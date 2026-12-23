# Kommunversionen (fork av Handy)

Den här mappen är en fork av [cjpais/Handy](https://github.com/cjpais/Handy)
(MIT-licens). Handys namn, logotyp och ikoner är inte öppna: innan appen
distribueras måste den få eget namn och egna ikoner.

- Uppströms: remote `upstream` → `https://github.com/cjpais/Handy.git`
- Vår gren: `kommun-main`
- Hämta nya Handy-versioner: `git fetch upstream && git merge upstream/main`

## Svenska modeller

Modellerna ligger i `src-tauri/src/catalog/kommun.json`. Filen läses av både
Rust-sidan (`catalog/mod.rs`) och gränssnittet (`src/lib/models/kommunCatalog.ts`),
så en modell läggs till på ett enda ställe.

| Modell            | Fil (standard)            | Storlek | Svenskt fel (FLEURS) | Väntan efter 30 s tal\* |
| ----------------- | ------------------------- | ------- | -------------------- | ----------------------- |
| Klang Pianissimo  | `pianissimo-sv-Q8_0.gguf` | 740 MB  | 6,5 % (Klang)        | ca 2 s                  |
| KB-Whisper Small  | `ggml-model-q5_0.bin`     | 175 MB  | 7,3 % (KBLab)        | ca 5 s                  |
| KB-Whisper Base   | `ggml-model-q5_0.bin`     | 55 MB   | 9,1 % (KBLab)        | ca 1,5 s                |
| KB-Whisper Medium | `ggml-model-q5_0.bin`     | 539 MB  | 6,6 % (KBLab)        | ca 15 s                 |

\* Uppskattning från Handys mätningar av basmodellerna (whisper-small osv. och
parakeet-tdt-0.6b-v3) på en Ryzen 4750U, endast processor. Felsiffrorna kommer
från modellernas egna modellkort och är inte mätta på samma sätt. Mät alltid
på kommunens egna datorer innan ni väljer standardmodell.

- Modellen laddas ned från Hugging Face första gången den väljs. Användaren
  kan ladda ned en eller flera och sedan välja vilken som används.
- Revision (commit) och sha256 är låsta i `kommun.json`, så nedladdade filer
  verifieras.
- Alla modeller är låsta till svenska (`"languages": ["sv"]`), så ingen
  språkdetektor behövs eller laddas ned.
- `"kommunOnly": true` döljer Handys övriga modeller. Sätt `false` för att
  visa hela katalogen igen.

### Lägga till en modell

1. Modellen måste gå att köra i transcribe.cpp: GGUF med känd arkitektur
   (whisper, parakeet m.fl.) eller en äldre whisper.cpp-fil (`.bin`).
2. Lägg till en post i `models` i `kommun.json`: `repository`, `revision`
   (40 tecken, från `https://huggingface.co/api/models/<repo>`), filer med
   storlek och sha256 (LFS-pekaren `.../raw/main/<fil>` visar dem), `rank`,
   `recommended`.
3. Lägg till svenskt fel och realtidsfaktor under `results` om de finns.
4. Kör `cargo test --lib catalog` och `bun run check:model-languages`.

## Framtida transkriberingsserver i kommunhuset

Målet: svaga datorer skickar ljudet till en server i kommunens eget nät,
får texten tillbaka och klistrar in den som vanligt. Inget ljud lämnar
kommunens nät.

**Var det kopplas in i klienten.** All transkribering slutar i
`TranscriptionManager::complete` i `src-tauri/src/managers/transcription.rs`,
som anropar `decode_batch(audio)` med 16 kHz mono-ljud (`Vec<f32>`). En
fjärrbackend ersätter just det anropet:

```
inspelning → VAD → complete()
                     ├─ lokalt:  decode_batch(audio)          (som idag)
                     └─ server:  POST ljud → text i svar      (nytt)
                   → finish_text() → inklistring
```

Allt före (inspelning, kortkommando, VAD) och efter (ordlistor,
inklistring) är oförändrat.

**Föreslaget upplägg.**

- Inställning `transcription_backend`: `local` (standard) eller
  `server { url }`. IT ska kunna låsa den centralt, till exempel via registret
  eller en konfigurationsfil i installationen.
- Protokoll: `POST /v1/audio/transcriptions` med WAV-fil och
  `language=sv`, svar `{ "text": "..." }`. Det OpenAI-kompatibla formatet
  stöds redan av whisper.cpp:s `whisper-server` och flera andra servrar, så
  servern kan till en början vara en färdig komponent.
- Servern kör samma modellfiler (`kommun.json`) på en maskin med grafikkort.
- Krav: HTTPS med kommunens certifikat, autentisering (till exempel
  Windows-inloggning/Kerberos eller mTLS), ingen lagring av ljud eller text
  på servern, ingen loggning av innehåll.
- Fallback: går servern inte att nå används lokal modell om en finns
  nedladdad, annars visas ett tydligt felmeddelande (notice).
- Läget `server` gör att klienten inte behöver ladda ned någon modell alls.

## Kvar att göra innan driftsättning

Handy har funktioner som skickar data över nätet eller sparar text på disk.
De är inte ändrade än:

- Spegelservern `blob.handy.computer`: reserv om Hugging Face inte svarar.
  Används inte av de svenska modellerna.
- Efterbearbetning med språkmodell (`llm_client.rs`): ska tas bort helt.
- Historiken (`managers/history.rs`) sparar transkriberingar i SQLite: ska
  stängas av eller bara finnas i minnet.
- Eget namn, egna ikoner, svenska som standardspråk i gränssnittet,
  kodsignering och MSI-paket.
