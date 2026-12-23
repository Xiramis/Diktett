# Hjälp med Diktett

[In English](help.md)

<a id="secure-input"></a>

## Kortkommandot slutar fungera på Mac

macOS har ett skydd som heter _Secure Input_. Det slås på när du skriver ett lösenord, så att inget annat program kan läsa tangenterna. Ibland glömmer ett program att slå av det igen. Då hör Diktett inte ditt kortkommando.

Prova i den här ordningen:

1. Klicka utanför lösenordsrutan, eller stäng fönstret där du skrev lösenordet.
2. Avsluta programmet som Diktett nämner i varningen och öppna det igen. Lösenordshanterare, webbläsare och Terminal är vanliga orsaker.
3. Använder du Terminal? Öppna menyn **Terminal** och se till att säker tangentbordsinmatning (_Secure Keyboard Entry_) inte är ibockad.
4. Lås skärmen med **Ctrl + Cmd + Q** och lås upp den igen.
5. Hjälper inget av det, starta om datorn.

Varningen i Diktett försvinner av sig själv när kortkommandot fungerar igen.

<a id="linux"></a>

## Diktett på Linux

Linux-versionen är inte lika väl testad som versionerna för Windows och Mac.

### Texten klistras inte in

Diktett behöver ett hjälpprogram för att klistra in texten. Vilket beror på om datorn kör X11 eller Wayland. Skriv `echo $XDG_SESSION_TYPE` i en terminal för att se vilket du har.

| Du har  | Installera | Kommando för Ubuntu och Debian |
| ------- | ---------- | ------------------------------ |
| X11     | `xdotool`  | `sudo apt install xdotool`     |
| Wayland | `wtype`    | `sudo apt install wtype`       |

Starta sedan om Diktett. Fungerar det ändå inte kan du byta **Avancerat → Klistra-in-metod**.

`wtype` fungerar inte i GNOME på Wayland, som är standard i Ubuntu 26.04. Följ då [guiden för Ubuntu 26.04](troubleshooting/ubuntu-26-04-gnome-wayland/README.md) (på engelska).

### Programmet startar inte

Står det `libgtk-layer-shell.so.0` i felmeddelandet saknas ett paket:

- Ubuntu och Debian: `sudo apt install libgtk-layer-shell0`
- Fedora: `sudo dnf install gtk-layer-shell`

## Hittar du inte svaret?

[Skapa ett ärende på GitHub](https://github.com/Xiramis/Diktett/issues). Skriv vad du gjorde, vad som hände och vilken version du har. Versionen står under **Om** i Diktett.
