/*
 * KaosCord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { getIsKaosCordHidden, setKaosCordHidden } from "@api/KaosCordVisibility";
import { Devs } from "@utils/constants";
import definePlugin from "@utils/types";

export default definePlugin({
    name: "HideKaosCord",
    description: "Press F8 to hide or bring back everything KaosCord shows: buttons, icons, menu entries, badges and settings. Plugins keep working.",
    authors: [Devs.rootpoi],
    required: false,

    start() {
        document.addEventListener("keydown", this._onKeyDown);
    },

    stop() {
        document.removeEventListener("keydown", this._onKeyDown);
        setKaosCordHidden(false);
    },

    _onKeyDown(e: KeyboardEvent) {
        if (e.key === "F8" && !e.ctrlKey && !e.altKey && !e.shiftKey && !e.metaKey) {
            e.preventDefault();
            setKaosCordHidden(!getIsKaosCordHidden());
        }
    }
});
