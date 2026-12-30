<div dir="rtl">

<p align="center"><img src="assets/nazzil/app-icon.png" width="120" alt="نزّل"></p>

# نزّل · Nazzil

برنامج تنزيل عربي سهل ومجاني للماك والويندوز. الصق الرابط واضغط تنزيل. ينزّل الملفات والفيديو بسرعة، ويكمل من حيث توقف إذا انقطع الإنترنت.

## ثلاث خطوات

1. **نزّل البرنامج** من [صفحة التنزيل](https://github.com/aljnada/nazzil/releases/latest).
   - ماك (معالج Apple M1 وما بعده): الملف الذي ينتهي بـ `aarch64.dmg`
   - ويندوز 10 و11: الملف الذي ينتهي بـ `x64-setup.exe`
2. **افتحه.** على الماك اسحب Nazzil إلى مجلد Applications ثم افتحه. على ويندوز شغّل ملف التثبيت.
3. **الصق الرابط** في المربع واضغط تنزيل.

## أول مرة على الماك

الماك سيحذّرك عند أول فتح، لأن البرنامج مجاني وغير موقّع من Apple. هذا متوقع.

- اضغط على Nazzil بالزر الأيمن، ثم Open، ثم Open.
- إذا لم يظهر زر Open (macOS 15 وما بعده): اضغط Done في رسالة التحذير، ثم افتح System Settings ثم Privacy & Security، وانزل إلى الأسفل واضغط Open Anyway بجانب اسم Nazzil.

تحتاج هذا مرة واحدة فقط.

## أول مرة على ويندوز

ستظهر نافذة زرقاء: Windows protected your PC. اضغط More info ثم Run anyway.

## مسؤوليتك

أنت مسؤول عن تنزيل ما يحق لك تنزيله فقط. احترم حقوق أصحاب المحتوى وشروط المواقع.

## المصدر والرخصة

مبني على [Prism Download Manager](https://github.com/FortoGraphy/prism-download-manager) من FortoGraphy، برخصة MIT. نص الرخصة في [LICENSE](LICENSE)، ورخص المكونات الأخرى في [THIRD_PARTY.md](THIRD_PARTY.md).

هذه نسخة مستقلة، وليست من صنع أصحاب المشروع الأصلي ولا بدعمهم.

</div>

---

## English

Nazzil (نزّل) is a free, Arabic-first download manager for Mac and Windows. Paste a link, press download.

**Based on [Prism Download Manager](https://github.com/FortoGraphy/prism-download-manager) by FortoGraphy, MIT licence.** The licence text is in [LICENSE](LICENSE); third-party licences are in [THIRD_PARTY.md](THIRD_PARTY.md). This is a separate edition, not made or supported by the original authors.

What is different from the original: a new name and icon, Arabic and right-to-left from the first start, simpler Arabic wording, one box to paste a link, a shorter toolbar, no in-app updater, no browser extension, and it does not start with the computer unless you turn that on.

- Download: [latest release](https://github.com/aljnada/nazzil/releases/latest). Mac (Apple Silicon) `.dmg`, Windows 10/11 `-setup.exe`.
- The files are not code-signed. On Mac: right click, Open; on macOS 15 and later use System Settings, Privacy & Security, Open Anyway. On Windows: More info, Run anyway.
- For video it downloads yt-dlp, FFmpeg and Deno from their own project pages the first time they are needed.
- You are responsible for downloading only what you have the right to download.
- Building: see [BUILD.md](BUILD.md), or run the Release workflow in GitHub Actions.
