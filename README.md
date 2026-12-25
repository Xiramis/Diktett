<p align="center">
  <img src="src-tauri/icons/diktett-icon.png" alt="" width="96" height="96">
</p>

<h1 align="center">Diktett</h1>

<p align="center"><strong>Tal till text på svenska som stannar på din dator.</strong></p>

Diktett är ett litet program för Mac och Linux, och snart Windows, som skriver det du säger, i vilket program som helst: Treserva, Word, webbläsaren eller mejlet. Håll ned ett kortkommando, prata och släpp. Texten hamnar där markören står.

Diktett är gjort i första hand som stöd för personer med dyslexi, men passar alla som hellre pratar än skriver.

## Varför Diktett?

Windows inbyggda röstinmatning (Win + H) skickar ljudet till en extern server. I verksamheter som hanterar känsliga uppgifter, till exempel socialtjänsten, går det inte. Diktett gör samma sak helt lokalt:

- **Inget lämnar datorn.** Ljud och text skickas aldrig till någon molntjänst. Taligenkänningen körs på datorn.
- **Byggt för svenska.** Diktett använder svenska röstmodeller från Klang och Kungliga biblioteket (KBLab).
- **Fungerar överallt.** Texten klistras in i det program du arbetar i, precis som om du hade skrivit den.
- **Lugnt och enkelt.** Få val, tydliga texter, typsnittet Lexend och två färgteman, Bärnsten och Lagun.

## Så fungerar det

1. Håll ned kortkommandot (eller tryck en gång för att starta och en gång till för att stoppa).
2. Prata.
3. Släpp. Diktett gör om talet till text och klistrar in det.

Första gången du startar Diktett väljer du språk och laddar ned en röstmodell. Därefter fungerar allt utan internet.

## Röstmodeller

Du väljer en eller flera modeller och byter när du vill. Modellerna laddas ned en gång, och varje fil kontrolleras mot en kontrollsumma.

| Modell                           | Språk       | Storlek   | Passar för                                                                      |
| -------------------------------- | ----------- | --------- | ------------------------------------------------------------------------------- |
| Klang Pianissimo                 | Svenska     | ca 740 MB | Rekommenderas. Snabb och träffsäker, tränad på cirka 50 000 timmar svenskt tal. |
| KB-Whisper Small                 | Svenska     | ca 170 MB | Bra balans för vanliga arbetsdatorer.                                           |
| KB-Whisper Base                  | Svenska     | ca 55 MB  | De svagaste datorerna. Gör fler fel.                                            |
| KB-Whisper Medium                | Svenska     | ca 540 MB | Högst träffsäkerhet, kräver en snabbare dator.                                  |
| Parakeet V3, Whisper Turbo m.fl. | Många språk | varierar  | Om du pratar flera språk, till exempel svenska och engelska.                    |

## Fler funktioner

- **Egna ord**: lär Diktett namn och facktermer som den annars stavar fel.
- **Ta bort utfyllnadsord** som "eh" och "liksom".
- **Översättning**: prata svenska och få texten på ett annat språk. Kräver en lokal språkmodell, till exempel via [Ollama](https://ollama.com). Diktett vägrar skicka text till adresser utanför det lokala nätverket.
- **Historik** är avstängd som standard. Slår du på den sparas den bara på datorn och kan rensas automatiskt.

## Installera

Ladda ned senaste versionen under [Releases](../../releases/latest): `.dmg` för Mac med Apple-chip och `.deb`, `.rpm` eller `.AppImage` för Linux. Windows-versionen kommer senare. `SHA256SUMS.txt` innehåller kontrollsummor. Finns det ingen version där ännu ligger testbyggen under [Actions](../../actions).

Diktett uppdaterar sig inte av sig självt. Under **Om** kan du slå på en avisering som säger till när det finns en ny version.

Fungerar något inte? Se [hjälpsidan](docs/hjalp.md).

## Bygga själv

Se [BUILD.md](BUILD.md) för vad som behöver installeras och [docs/modeller.md](docs/modeller.md) för hur röstmodellerna läggs in. Kort version:

```bash
bun install
bun run tauri dev
```

## Licens och tack

Diktett är fri programvara under [MIT-licensen](LICENSE), utgiven av Walter Hultman AB.

Diktett bygger på [Handy](https://github.com/cjpais/Handy) av CJ Pais, ett öppet tal-till-text-program under samma licens. Stort tack också till [KBLab vid Kungliga biblioteket](https://huggingface.co/KBLab) för KB-Whisper, till [Klang](https://huggingface.co/KlangAI) för Pianissimo och till Georgi Gerganov med medarbetare för ggml. Röstmodellerna ingår inte i koden och har sina egna licenser.

---

**In English:** Diktett is a local, offline speech-to-text app for macOS and Linux (Windows coming later), focused on Swedish and built as an accessibility aid for people with dyslexia. Audio never leaves the computer. It is a fork of [Handy](https://github.com/cjpais/Handy) and released under the MIT license.
