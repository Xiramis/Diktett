# Diktett – kommandon

Allt körs i Terminalen på Macen.

## Varje dag

**1. Gå till projektmappen**

```bash
cd "/Users/walterhultman/Git Repository/Local Transcriber"
```

**2. Starta appen (utvecklingsläge)**

```bash
bun run tauri dev
```

Första starten och starten efter ändringar i Rust-delen tar några minuter. Senare starter går fort. Ändringar i utseendet syns direkt medan appen är igång.

**3. Stänga appen**

Tryck **Ctrl + C** i Terminalfönstret.

## Om något krånglar

**"cargo: command not found"** (Terminalen hittar inte Rust):

```bash
source "$HOME/.cargo/env"
```

**Efter att nya paket har lagts till**, eller om appen klagar på att något saknas:

```bash
bun install
```

## Börja om

**Se introduktionen igen.** Raderar bara inställningarna, modellerna ligger kvar. Stäng appen först.

```bash
rm ~/Library/Application\ Support/se.diktett.app/settings_store.json
```

**Helt från noll.** Raderar även modeller och historik, så modellerna laddas ned på nytt.

```bash
rm -rf ~/Library/Application\ Support/se.diktett.app
```

**Öppna appens datamapp i Finder:**

```bash
open ~/Library/Application\ Support/se.diktett.app
```

## Inne i appen

- **Cmd + Shift + D** visar eller döljer felsökningssidan. Där kan du förhandsvisa eller köra introduktionen.
- Loggmappen hittar du under **Om → Loggmapp**.

## Kontroller (valfritt)

```bash
bun run lint                 # letar fel i koden
bun run check:translations   # kollar att svenskan och engelskan har samma texter
```

## Bygga en riktig app

```bash
bun run tauri build
```

Färdiga filer hamnar i `src-tauri/target/release/bundle/` som `Diktett.app` och en `.dmg`. Appen är inte signerad än, så första gången öppnar du den med högerklick → Öppna. Windows-versionen byggs via GitHub.

## Släppa en version

Se [slappa-version.md](slappa-version.md).

## Översättning

Översättningen kräver att Ollama är igång. Startar du Ollama-appen i menyraden behöver du inte göra något mer.

## Git och GitHub

Repot finns på https://github.com/Xiramis/Diktett. Handys original heter `upstream`.

**Ladda upp dina ändringar:**

```bash
git add -A
git commit -m "Kort beskrivning av ändringen"
git push
```

Varje push till `main` startar ett Windows-bygge. Den färdiga installationsfilen hittar du under **Actions → Bygg Windows → senaste körningen → Artifacts**.

**Bygga för Mac eller Linux:** gå till **Actions → Bygg Mac** (eller **Bygg Linux**) **→ Run workflow** och starta.

**Hämta nyheter från Handy (avancerat):**

```bash
git fetch upstream
git merge upstream/main
```
