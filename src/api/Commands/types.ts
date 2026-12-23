/*
 * KaosCord, a Discord client mod
 * Copyright (c) 2025 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { Command } from "@kaoscord/discord-types";
export { ApplicationCommandInputType, ApplicationCommandOptionType, ApplicationCommandType } from "@kaoscord/discord-types/enums";

export interface KaosCordCommand extends Command {
    isKaosCordCommand?: boolean;
}
