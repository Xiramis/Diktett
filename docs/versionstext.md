## Nytt i den här versionen

- Skriv här vad som är nytt innan du publicerar.

## Vilken fil ska jag välja?

- **Windows:** filen som slutar på `-setup.exe`. IT-avdelningar som installerar för hela datorn använder `.msi`.
- **Mac med Apple-chip (M1 eller senare):** filen som slutar på `.dmg`.
- **Linux (vanlig Intel- eller AMD-dator):** `.deb` för Ubuntu och Debian, `.rpm` för Fedora. För andra nyare system finns `.AppImage`, som du först gör körbar med `chmod +x <fil>`. Läs också [hjälpen för Linux](https://github.com/Xiramis/Diktett/blob/main/docs/hjalp.md#linux), för oftast behövs ett litet hjälpprogram för att texten ska klistras in.

**Obs:** Windows-versionen är ännu inte provad på en vanlig Windows-dator. Berätta gärna [på GitHub](https://github.com/Xiramis/Diktett/issues) hur det går.

`SHA256SUMS.txt` innehåller kontrollsummor för alla filer. Jämför med `Get-FileHash <fil>` i PowerShell på Windows eller `shasum -a 256 <fil>` på Mac och `sha256sum <fil>` på Linux.
