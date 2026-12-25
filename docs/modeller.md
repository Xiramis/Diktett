# Svenska röstmodeller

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
från modellernas egna modellkort och är inte mätta på samma sätt. Mät gärna
på de datorer som ska användas innan du väljer standardmodell.

- Modellen laddas ned från Hugging Face första gången den väljs. Användaren
  kan ladda ned en eller flera och sedan välja vilken som används.
- Revision (commit) och sha256 är låsta i `kommun.json`, så nedladdade filer
  verifieras.
- Modellerna i `models` är låsta till svenska (`"languages": ["sv"]`), så ingen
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
