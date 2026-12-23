# KaosCord

KaosCord is a client mod for Discord. It loads with the official app and adds plugins, themes, and a settings panel inside Discord.

KaosCord is a fork of [Vencord](https://github.com/Vendicated/Vencord)

[Website](https://kaoscord.com) · [Download](https://kaoscord.com/download) · [Discord](https://discord.gg/kaoscord)

## Platforms

| Platform | What KaosCord runs in | How to get it |
|---|---|---|
| Windows 10 and 11 | Discord's desktop app: Stable, PTB and Canary | `KaosCordInstaller.exe` |
| macOS | Discord, PTB or Canary in Applications | `install.sh`, or the installer app `KaosCordInstaller-macOS.zip` |
| Linux | Discord's official `.deb`, `.tar.gz` and Flatpak (Stable, PTB, Canary); not Snap | `install.sh` |
| Browser | Discord on the web (discord.com, PTB, Canary) in Chrome, Edge, Brave, Opera and other Chromium browsers | The extension `KaosCordWeb.zip`. Firefox isn't supported yet: Mozilla hasn't signed the extension |
| KaosCord Desktop (Windows 10 and 11, 64-bit) | KaosCord's own app around Discord's web app, no Discord app needed | From [KaosCord/KaosCordDesktop](https://github.com/KaosCord/KaosCordDesktop) |
| Android 9 or newer | A separate KaosCord app built from the Discord on the phone, no root | KaosCord Installer (`.apk`), from [KaosCord/kaoscord-mobile](https://github.com/KaosCord/kaoscord-mobile) |
| iOS and iPadOS 16 or newer | Discord with KaosCord inside, sideloaded, no jailbreak | `KaosCord.ipa`, from [KaosCord/kaoscord-mobile](https://github.com/KaosCord/kaoscord-mobile) |

Every download is on [kaoscord.com/download](https://kaoscord.com/download); the files themselves are on this repository's [latest release](https://github.com/KaosCord/KaosCord/releases/latest). This repository is the mod for Discord's desktop app and the browser. KaosCord Desktop is developed and released in [KaosCord/KaosCordDesktop](https://github.com/KaosCord/KaosCordDesktop), and the phone apps in [KaosCord/kaoscord-mobile](https://github.com/KaosCord/kaoscord-mobile). A userscript for Tampermonkey can be built from this repository (`pnpm buildWeb` writes `dist/KaosCord.user.js`), but isn't published.

## Install

Close Discord completely before installing, then open it again when the installer finishes.

### Windows

Windows 10 and 11. Stable, PTB, and Canary.

1. Download [KaosCordInstaller.exe](https://github.com/KaosCord/KaosCord/releases/latest/download/KaosCordInstaller.exe).
2. If the browser blocks the file, use [KaosCordInstaller.zip](https://github.com/KaosCord/KaosCord/releases/latest/download/KaosCordInstaller.zip) instead. It contains the same installer.
3. Run the installer and start Discord.

### macOS and Linux

macOS: Discord, PTB, or Canary in Applications. Linux: the official `.deb`, `.tar.gz`, or Flatpak; Snap is not supported.

Run this in Terminal:

```sh
sh -c "$(curl -fsSL https://kaoscord.com/install.sh)"
```

The installer downloads KaosCord, checks every file against the release checksums, and patches the Discord installs you pick.

On macOS, the first run may stop with "macOS blocked the change". Open **System Settings > Privacy & Security > App Management**, turn on Terminal, reopen Terminal, and run the command again. When Discord updates itself on macOS, run the installer again and choose **Repair KaosCord**. If you'd rather not use Terminal, download [KaosCordInstaller-macOS.zip](https://github.com/KaosCord/KaosCord/releases/latest/download/KaosCordInstaller-macOS.zip), unzip it and open KaosCord Installer.

### Browser

1. Download [KaosCordWeb.zip](https://github.com/KaosCord/KaosCord/releases/latest/download/KaosCordWeb.zip) and unzip it into a folder you keep.
2. Open `chrome://extensions` (`edge://extensions`, `brave://extensions`) and turn on Developer mode.
3. Click **Load unpacked**, choose the folder, and reload discord.com.

### Android and iOS

See [kaoscord.com/download](https://kaoscord.com/download#mobile) and [KaosCord/kaoscord-mobile](https://github.com/KaosCord/kaoscord-mobile).

## Uninstall

On Windows, open the installer again and restore the vanilla client.

On macOS and Linux, run the installer again and choose **Uninstall KaosCord**. Your KaosCord settings stay on disk in case you come back.

## Build

Node.js 22 or newer, and [pnpm](https://pnpm.io).

```sh
git clone https://github.com/KaosCord/KaosCord.git
cd KaosCord
pnpm install
pnpm build
pnpm inject
```

`pnpm uninject` removes the local install. `pnpm watch` rebuilds while you edit.

## Plugins

KaosCord ships with 500 built-in plugins, with every plugin and setting available in English, Turkish, Russian, Spanish and French. Turn them on from the Plugins tab in Discord's settings.

Plugin ideas and fixes go through pull requests. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening one.

## Performance

KaosCord ships 500 plugins, nearly three times as many as Vencord, and runs in the same memory: within 2% of Vencord and below Equicord on every memory measure, with the lowest idle CPU of the three. Plugins are only loaded when you turn them on. [KaosCord Desktop](#kaoscord-desktop), KaosCord's own app, runs the same 500 plugins in at least 130 MB less memory than Discord's app with any of the three mods, and was usable about a second sooner in these runs (part of that gap is KaosCord's own startup work since October, see below).

| | [KaosCord Desktop](https://github.com/kaoscord/kaoscorddesktop) | KaosCord | Vencord | Equicord | Vanilla Discord |
|---|---:|---:|---:|---:|---:|
| Plugins | **500** | **500** | 178 | 381 | – |
| Total RAM | **551 MB** | 698 MB | 687 MB | 727 MB | 672 MB |
| Renderer RAM | **302 MB** | 401 MB | 397 MB | 415 MB | 366 MB |
| JS heap after GC | **103 MB** | 107 MB | 106 MB | 110 MB | 98 MB |
| Idle CPU (one core) | **1.02%**\* | 1.80% | 1.87% | 1.88% | 1.51% |
| Launch to usable | **2.50 s** | 3.75 s | 3.42 s | 3.43 s | 3.38 s |

Medians of 6 cold launches each, default settings, Intel Core i5-12400F with 32 GB RAM on Windows 10. The four Discord app columns ran on the same Discord Stable build (1.0.9265); KaosCord Desktop loads Discord's web app instead. Bold marks the best of everything but vanilla Discord. See the [benchmark](benchmark/README.md) for the method, every run and a script to run it yourself.

KaosCord Desktop 1.0.0 was measured on 15 November 2026 with the same script, PC and Discord account, the other columns on 23 October 2026. The KaosCord column is a development build from that morning, from before 4.0.26 and before the patch cache that came that evening. \*Idle CPU follows what Discord's page shows: on the 15th the account's Friends page had 12 friends online with live activity timers, against 4 in October, and KaosCord's own code was about 3% of that work. Signed out, with nothing changing on screen, the app idles under 1% of one core. More in [KaosCord Desktop's README](https://github.com/KaosCord/KaosCordDesktop#lightweight).

## KaosCord Desktop

KaosCord also has an app of its own: Discord in an KaosCord window, with every KaosCord plugin, setting and theme, and no Discord desktop app to patch. It has its own repository, [KaosCord/KaosCordDesktop](https://github.com/KaosCord/KaosCordDesktop), where it's released and where its issues go. This repository builds the KaosCord the app loads (the `kaoscordDesktop` build), the way it builds the mod.

## Credits

KaosCord is built on [Vencord](https://github.com/Vendicated/Vencord) by Vendicated and its contributors. Most of its plugins come from [Equicord](https://github.com/Equicord/Equicord), by the Equicord contributors: KaosCord includes every one of them. The code that came from both keeps its authors and its copyright notices. KaosCord Desktop is KaosCord's own code, written with [Vesktop](https://github.com/Vencord/Vesktop) as the example of what a desktop app around Discord's web app needs, and [arRPC](https://github.com/OpenAsar/arrpc) is what the game activity plugin talks to. Thank you all.

## License

[GPL-3.0-or-later](LICENSE), as Vencord's code requires of everything built on it. Copyright © Vendicated and the Vencord contributors, the Equicord contributors, and the KaosCord team. Each file's header names the year it was first written.

KaosCord is not affiliated with Discord Inc.
