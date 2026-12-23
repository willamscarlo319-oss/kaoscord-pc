/*
 * KaosCord, a Discord client mod
 * Copyright (c) 2023 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export const enum IpcEvents {
    INIT_FILE_WATCHERS = "KaosCordInitFileWatchers",

    OPEN_QUICKCSS = "KaosCordOpenQuickCss",
    GET_QUICK_CSS = "KaosCordGetQuickCss",
    SET_QUICK_CSS = "KaosCordSetQuickCss",
    QUICK_CSS_UPDATE = "KaosCordQuickCssUpdate",

    GET_SETTINGS = "KaosCordGetSettings",
    SET_SETTINGS = "KaosCordSetSettings",

    GET_THEMES_LIST = "KaosCordGetThemesList",
    GET_THEME_DATA = "KaosCordGetThemeData",
    GET_THEME_SYSTEM_VALUES = "KaosCordGetThemeSystemValues",
    THEME_UPDATE = "KaosCordThemeUpdate",

    OPEN_EXTERNAL = "KaosCordOpenExternal",
    OPEN_THEMES_FOLDER = "KaosCordOpenThemesFolder",
    OPEN_SETTINGS_FOLDER = "KaosCordOpenSettingsFolder",

    GET_UPDATES = "KaosCordGetUpdates",
    GET_REPO = "KaosCordGetRepo",
    UPDATE = "KaosCordUpdate",
    BUILD = "KaosCordBuild",
    CONFIRM_UPDATE = "KaosCordConfirmUpdate",
    GET_UPDATE_TRUST = "KaosCordGetUpdateTrust",
    TAKE_ROLLBACK_NOTICE = "KaosCordTakeRollbackNotice",

    BOOT_CONFIRM = "KaosCordBootConfirm",
    BOOT_REPORT_CRASH = "KaosCordBootReportCrash",
    BOOT_REQUEST_SAFE_MODE = "KaosCordBootRequestSafeMode",

    GET_MEMORY_STATS = "KaosCordGetMemoryStats",
    TRIM_MEMORY = "KaosCordTrimMemory",

    OPEN_MONACO_EDITOR = "KaosCordOpenMonacoEditor",
    GET_MONACO_THEME = "KaosCordGetMonacoTheme",

    GET_PLUGIN_IPC_METHOD_MAP = "KaosCordGetPluginIpcMethodMap",

    CSP_IS_DOMAIN_ALLOWED = "KaosCordCspIsDomainAllowed",
    CSP_REMOVE_OVERRIDE = "KaosCordCspRemoveOverride",
    CSP_REQUEST_ADD_OVERRIDE = "KaosCordCspRequestAddOverride",

    GET_RENDERER_CSS = "KaosCordGetRendererCss",
    RENDERER_CSS_UPDATE = "KaosCordRendererCssUpdate",
    PRELOAD_GET_RENDERER_JS = "KaosCordPreloadGetRendererJs",

    SUPPORTS_WINDOWS_MATERIAL = "KaosCordSupportsWindowsMaterial",
}
