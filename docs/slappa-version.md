# Släppa en ny version

## Varje gång

1. Höj versionen. Hoppa över det här första gången, för numret står redan på 0.1.0. Numret måste vara högre än det förra, annars får användarna ingen avisering.

   ```bash
   bun run version 0.2.0
   git commit -am "Version 0.2.0"
   git push
   ```

2. Gå till **Actions → Släpp version → Run workflow**. Mac och Linux är ibockade från början. Bocka i _Ta med Windows_ när Windows-versionen ska släppas. Räkna med ungefär en timme.
3. Gå till **Releases** i repot. Där ligger ett utkast med installationsfilerna och `SHA256SUMS.txt`. Bara du ser det.
4. Ladda ned filerna och testa dem.
5. Öppna utkastet och skriv vad som är nytt. Texten kommer från `docs/versionstext.md`, så ändra gärna där före nästa version. När Windows är med ska filerna för Windows också stå där (`-setup.exe`, och `.msi` för IT-avdelningar). Klicka sedan på **Publish release**.

När du har publicerat får de som har slagit på aviseringen veta att versionen finns, inom ett dygn. Bocka inte i _Set as a pre-release_, för då skickas ingen avisering.

## Engångsjobb: Apple

Fem hemligheter ska in under **Settings → Secrets and variables → Actions → New repository secret**.

| Hemlighet                    | Vad det är                                                                                                            |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `APPLE_CERTIFICATE`          | Certifikatet _Developer ID Application_ som text, se nedan                                                            |
| `APPLE_CERTIFICATE_PASSWORD` | Lösenordet du väljer när du exporterar certifikatet                                                                   |
| `APPLE_ID`                   | E-postadressen till ditt Apple-konto                                                                                  |
| `APPLE_PASSWORD`             | Ett appspecifikt lösenord från [account.apple.com](https://account.apple.com), **inte** ditt vanliga                  |
| `APPLE_TEAM_ID`              | Team ID, tio tecken, under _Membership details_ på [developer.apple.com/account](https://developer.apple.com/account) |

Så får du fram certifikatet:

1. Har du redan ett _Developer ID Application_-certifikat, till exempel för Fakturett, kan du använda det. Annars skapar du ett under _Certificates_ på developer.apple.com.
2. Öppna **Nyckelhanterare** → **Mina certifikat**. Högerklicka på certifikatet, välj **Exportera** och spara som `.p12` med ett lösenord.
3. Gör om filen till text och kopiera den:

   ```bash
   openssl base64 -A -in ~/Desktop/certifikat.p12 | pbcopy
   ```

4. Klistra in som `APPLE_CERTIFICATE`. Ta sedan bort `.p12`-filen från skrivbordet.

Lägg aldrig certifikatet eller lösenorden i projektmappen.

## Engångsjobb: Windows

Windows-versionen går att släppa utan signering, men då varnar Windows för en okänd utgivare. Signering görs med [Azure Artifact Signing](https://azure.microsoft.com/en-us/products/artifact-signing). Företag i EU kan ansöka, privatpersoner i Sverige kan inte det. Walter Hultman AB behöver alltså stå som sökande.

Signering tar inte bort SmartScreen-varningen direkt. Utgivarens namn visas från början, men varningen försvinner först när tillräckligt många har laddat ned programmet ([Microsoft](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/smartscreen-reputation)).

När kontot är godkänt läggs de här in på samma ställe på GitHub:

- **Secrets:** `AZURE_CLIENT_ID`, `AZURE_CLIENT_SECRET`, `AZURE_TENANT_ID`
- **Variables:** `AZURE_SIGNING_ENDPOINT`, `AZURE_SIGNING_ACCOUNT`, `AZURE_SIGNING_PROFILE`

Bocka sedan i **Ta med Windows** och **Signera Windows-versionen** när du startar _Släpp version_.
