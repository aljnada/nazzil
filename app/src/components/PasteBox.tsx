import { useState } from "react";
import { Icon } from "../design/icons";
import { api } from "../lib/api";
import { t } from "../lib/i18n";
import { isTorrentLink, looksLikeUrl } from "../lib/present";
import { hexEncode } from "../lib/route";
import { readClipboardText } from "../lib/win";
import { TextField } from "./Controls";

/** The first thing a new user sees: one box for a link and one button. With nothing typed the
 *  button pastes; with a link in the box it downloads (the same way as the Add URL window). */
export function PasteBox() {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const link = url.trim();
  const valid = looksLikeUrl(link) || /^ftps?:\/\//i.test(link);

  const change = (v: string) => {
    setUrl(v);
    setError("");
  };
  const submit = async () => {
    if (!valid || busy) return;
    setBusy(true);
    setError("");
    try {
      if (isTorrentLink(link)) await api.openWindow("torrent", hexEncode(link));
      else await api.addUrl({ url: link });
      setUrl("");
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="pastebox">
      <div className="pastebox__row">
        <TextField value={url} onChange={change} label={t("Download address")} icon="link" placeholder="https://…" invalid={!!error} onEnter={() => void submit()} />
        {link ? (
          <button type="button" className="btn btn--primary" disabled={!valid || busy} onClick={() => void submit()}>
            <Icon name="download" size={16} /> {busy ? t("Checking…") : t("Download")}
          </button>
        ) : (
          <button type="button" className="btn btn--primary" onClick={() => void readClipboardText().then((v) => change(v.trim()))}>
            {t("Paste")}
          </button>
        )}
      </div>
      {error && <span className="field__hint text-danger">{error}</span>}
    </div>
  );
}
