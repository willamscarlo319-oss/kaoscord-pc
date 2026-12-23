/*
 * KaosCord, a Discord client mod
 * Copyright (c) 2026 rootpoi and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/** What KaosCord Desktop's window and its main process say to each other, apart from KaosCord's own IPC */
export const enum DesktopIpc {
    /** The screens and windows the share picker shows */
    GET_SOURCES = "KaosCordDesktopGetSources",
    /** The one picked from them, for the getDisplayMedia call that follows */
    PICK_SOURCE = "KaosCordDesktopPickSource",
    RELAUNCH = "KaosCordDesktopRelaunch",
    COPY_IMAGE = "KaosCordDesktopCopyImage",
    /** Discord's title bar buttons: minimize, maximize (or restore) and close */
    WINDOW = "KaosCordDesktopWindow",
    /** Game Mode starts or stops wanting to know which games run */
    GAMES_WATCH = "KaosCordDesktopGamesWatch",
    /** To the page: the games running now, by executable name */
    GAMES = "KaosCordDesktopGames",
    /** The app's icon (desktop/src/icon.ts), for KaosCord's settings */
    GET_ICON = "KaosCordDesktopGetIcon",
    SET_ICON = "KaosCordDesktopSetIcon",
}

export type WindowAction = "minimize" | "maximize" | "close";

export interface ShareSource {
    id: string;
    name: string;
    /** A whole screen rather than one window */
    screen: boolean;
    /** A small JPEG of it, as a data: URL */
    thumbnail: string;
}

export interface PickedSource {
    id: string;
    /** Share the computer's sound too (Windows only) */
    audio: boolean;
}
