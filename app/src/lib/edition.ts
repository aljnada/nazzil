// What makes this edition (Nazzil) different from the original Prism. Everything that is decided
// once for the whole interface lives here.

/** The product's name in the interface. Every translated text says "Prism"; `t()` puts this name
 *  in its place, so the interface is renamed here. (Installer, tray and system texts are not:
 *  see tauri.conf.json and `app_name` in app/src-tauri/src/i18n.rs.) */
export const APP_NAME: string = "Nazzil";

/** The name in Arabic letters, for the languages written with them. */
export const APP_NAME_AR: string = "نزّل";

/** The name as a given interface language writes it. */
export const appName = (language: string): string => (language === "ar" || language === "fa" ? APP_NAME_AR : APP_NAME);

/** The link with the original project's browser extension. Off: the extension is the original
 *  author's, carries the original name and is published by them. Keep in step with
 *  `BROWSER_LINK` in app/src-tauri/src/main.rs. */
export const BROWSER_LINK: boolean = false;

/** The "What's new" sheet. Off: its notes are the original project's release history. */
export const WHATS_NEW: boolean = false;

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
  ar: "مبني على Prism Download Manager من FortoGraphy، برخصة MIT.",
  en: "Based on Prism Download Manager by FortoGraphy, MIT licence.",
} as const;

/** The original project's page, for the credit. */
export const ORIGINAL_URL = "https://github.com/FortoGraphy/prism-download-manager";
