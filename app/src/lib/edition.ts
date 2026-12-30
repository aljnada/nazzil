// What makes this edition different from the original Prism. Everything that is decided once
// for the whole interface lives here.

/** The product's name in the interface. Every translated text says "Prism"; `t()` puts this name
 *  in its place, so the interface is renamed here. (Installer, tray and system texts are not:
 *  see tauri.conf.json, app/src-tauri/src/i18n.rs and tray.rs.) */
export const APP_NAME: string = "Prism";

/** The language of a fresh install, and of the window until the settings are read. */
export const DEFAULT_LANGUAGE = "ar";

/** The in-app updater. Off: the only release feed it knew was the original project's, whose
 *  installers would replace this edition. Keep in step with `UPDATES_ENABLED` in updates.rs. */
export const UPDATES_ENABLED: boolean = false;

/** The original project's own invitations: its Discord, its GitHub star requests and its
 *  announcements. They'd be misleading in a different edition. (The credit in About stays.) */
export const UPSTREAM_LINKS: boolean = false;

/** The credit line in About. Kept out of the catalogs: only this edition has it. */
export const CREDIT = {
  ar: "مبني على برنامج Prism مفتوح المصدر من Jan Sechovec والمساهمين فيه، برخصة MIT.",
  en: "Based on the open-source Prism by Jan Sechovec and Prism contributors, MIT License.",
} as const;

/** The original project's page, for the credit. */
export const ORIGINAL_URL = "https://github.com/FortoGraphy/prism-download-manager";
