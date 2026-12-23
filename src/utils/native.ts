/*
 * KaosCord, a Discord client mod
 * Copyright (c) 2023 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export function relaunch() {
    if (IS_DISCORD_DESKTOP)
        window.DiscordNative.app.relaunch();
    else if (IS_KAOSCORD_DESKTOP)
        window.KaosCordDesktopNative.app.relaunch();
    else
        location.reload();
}


export function showItemInFolder(path: string) {
    if (typeof DiscordNative !== "undefined" && DiscordNative?.fileManager?.showItemInFolder) {
        DiscordNative.fileManager.showItemInFolder(path);
    } else if (typeof KaosCordNative !== "undefined" && (KaosCordNative as any)?.showItemInFolder) {
        (KaosCordNative as any).showItemInFolder(path);
    }
}
