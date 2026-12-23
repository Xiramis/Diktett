# Diktett help

[På svenska](hjalp.md)

<a id="secure-input"></a>

## The shortcut stops working on a Mac

macOS has a protection called _Secure Input_. It turns on while you type a password, so that no other app can read the keys. Sometimes an app forgets to turn it off again, and then Diktett can't hear your shortcut.

Try these in order:

1. Click outside the password field, or close the window where you typed the password.
2. Quit the app that Diktett names in the warning and open it again. Password managers, browsers and Terminal are common causes.
3. Using Terminal? Open the **Terminal** menu and make sure **Secure Keyboard Entry** isn't ticked.
4. Lock the screen with **Ctrl + Cmd + Q** and unlock it.
5. If none of that helps, restart the computer.

The warning in Diktett goes away by itself once the shortcut works again.

<a id="linux"></a>

## Diktett on Linux

The Linux version is less tested than the Windows and Mac versions.

### The text isn't pasted

Diktett needs a helper program to paste text. Which one depends on whether the computer runs X11 or Wayland. Run `echo $XDG_SESSION_TYPE` in a terminal to find out.

| You have | Install   | Command for Ubuntu and Debian |
| -------- | --------- | ----------------------------- |
| X11      | `xdotool` | `sudo apt install xdotool`    |
| Wayland  | `wtype`   | `sudo apt install wtype`      |

Then restart Diktett. If it still doesn't work, try another **Advanced → Paste Method**.

`wtype` doesn't work in GNOME on Wayland, the default in Ubuntu 26.04. Follow the [Ubuntu 26.04 guide](troubleshooting/ubuntu-26-04-gnome-wayland/README.md) instead.

### The app doesn't start

If the error mentions `libgtk-layer-shell.so.0`, a package is missing:

- Ubuntu and Debian: `sudo apt install libgtk-layer-shell0`
- Fedora: `sudo dnf install gtk-layer-shell`

## Can't find the answer?

[Open an issue on GitHub](https://github.com/Xiramis/Diktett/issues). Say what you did, what happened and which version you have. The version is under **About** in Diktett.
