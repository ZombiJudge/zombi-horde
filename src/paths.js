import { existsSync, renameSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const NAMES = { folder: 'Zombi Horde', hidden: '.zombi-horde' };
// Before 1.2.0 the app was called Zombi Roles. Its data moves to the new folder once.
const OLD_NAMES = { folder: 'Zombi Roles', hidden: '.zombi-roles' };

function installedFolder(names, env, platform, home) {
    if (platform === 'win32') {
        return join(env.APPDATA ?? join(home, 'AppData', 'Roaming'), names.folder);
    }

    return platform === 'darwin' ? join(home, 'Library', 'Application Support', names.folder) : join(home, names.hidden);
}

// Token, settings, and batch results live outside the app folder, so updates never touch them.
// A development copy, started without the launcher, keeps using its local data folder.
export function dataFolder(env = process.env, platform = process.platform, home = homedir()) {
    if (env.ZOMBI_DATA_DIR) {
        return env.ZOMBI_DATA_DIR;
    }

    if (!env.ZOMBI_APP_ROOT) {
        return 'data';
    }

    return installedFolder(NAMES, env, platform, home);
}

// Moves a Zombi Roles data folder to the Zombi Horde name, so an updated copy keeps its token and batches.
// On Linux the old hidden folder can also hold the release signing key, so it's left alone there.
export function moveOldDataFolder(env = process.env, platform = process.platform, home = homedir()) {
    if (env.ZOMBI_DATA_DIR || !env.ZOMBI_APP_ROOT || !['win32', 'darwin'].includes(platform)) {
        return false;
    }

    const from = installedFolder(OLD_NAMES, env, platform, home);
    const to = installedFolder(NAMES, env, platform, home);

    if (!existsSync(from) || existsSync(to)) {
        return false;
    }

    renameSync(from, to);
    return true;
}
