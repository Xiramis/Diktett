//! Tells the user that a newer Diktett exists. Nothing is downloaded or
//! installed: the user gets a link to the release page.
//!
//! Off by default. When on, the only request is a plain GET to GitHub's public
//! API. It carries no version, id or settings.

use crate::settings;
use log::debug;
use serde::{Deserialize, Serialize};
use specta::Type;
use std::time::Duration;
use tauri::AppHandle;

const LATEST_RELEASE_URL: &str = "https://api.github.com/repos/Xiramis/Diktett/releases/latest";
const RELEASE_PAGE_PREFIX: &str = "https://github.com/Xiramis/Diktett/releases/";
const TIMEOUT: Duration = Duration::from_secs(15);

#[derive(Debug, Deserialize)]
struct Release {
    tag_name: String,
    html_url: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Type)]
pub struct NewVersion {
    pub version: String,
    pub url: String,
}

/// `release` as a notice, if it is newer than `current` and links to
/// Diktett's own release page.
fn newer_release(current: &str, release: &Release) -> Option<NewVersion> {
    let current = semver::Version::parse(current).ok()?;
    let latest = semver::Version::parse(release.tag_name.trim_start_matches('v')).ok()?;
    (latest > current && release.html_url.starts_with(RELEASE_PAGE_PREFIX)).then(|| NewVersion {
        version: latest.to_string(),
        url: release.html_url.clone(),
    })
}

/// The newest published release, if it is newer than this build. `None` also
/// when notices are off, or nothing has been released yet.
#[tauri::command]
#[specta::specta]
pub async fn check_for_new_version(app: AppHandle) -> Result<Option<NewVersion>, String> {
    if !settings::update_checks_effectively_enabled(&settings::get_settings(&app)) {
        return Ok(None);
    }

    let client = reqwest::Client::builder()
        // GitHub rejects requests without a User-Agent.
        .user_agent("Diktett")
        .timeout(TIMEOUT)
        .build()
        .map_err(|e| e.to_string())?;
    let response = client
        .get(LATEST_RELEASE_URL)
        .header("Accept", "application/vnd.github+json")
        .send()
        .await
        .map_err(|e| e.to_string())?;

    // Drafts and pre-releases don't count, so this is 404 until the first release.
    if response.status() == reqwest::StatusCode::NOT_FOUND {
        debug!("No published Diktett release yet");
        return Ok(None);
    }
    let release: Release = response
        .error_for_status()
        .map_err(|e| e.to_string())?
        .json()
        .await
        .map_err(|e| e.to_string())?;

    Ok(newer_release(env!("CARGO_PKG_VERSION"), &release))
}

#[cfg(test)]
mod tests {
    use super::*;

    fn release(tag: &str) -> Release {
        Release {
            tag_name: tag.to_string(),
            html_url: format!("{RELEASE_PAGE_PREFIX}tag/{tag}"),
        }
    }

    #[test]
    fn reports_only_newer_versions() {
        let notice = newer_release("0.9.0", &release("v0.10.0")).unwrap();
        assert_eq!(notice.version, "0.10.0");
        assert!(newer_release("0.10.0", &release("v0.10.0")).is_none());
        assert!(newer_release("0.10.0", &release("v0.9.9")).is_none());
        assert!(newer_release("1.0.0", &release("v1.0.0-beta.1")).is_none());
    }

    #[test]
    fn ignores_unreadable_tags_and_foreign_links() {
        assert!(newer_release("0.1.0", &release("nightly")).is_none());
        let foreign = Release {
            tag_name: "v9.0.0".to_string(),
            html_url: "https://example.com/Diktett.exe".to_string(),
        };
        assert!(newer_release("0.1.0", &foreign).is_none());
    }
}
