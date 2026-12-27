# Chayishi Web

A small, dependency-free static site for Chayishi. Open `index.html` directly or serve this directory with `python3 -m http.server`.

## GitHub Pages

Push this directory to a `chayishi-web` GitHub repository. In **Settings → Pages**, choose **Deploy from a branch**, select the default branch and `/ (root)`, and save. All links and assets are relative, so the site works at a GitHub Pages project URL as well as a custom domain.

The terms and privacy pages are drafts for review. The privacy policy describes the app's diagnostics after Sentry session replay and performance tracing were disabled; publish it once a build with that change is released.

The logos, icons and Newsreader font come from the Chayishi app repository (`rn-chayishi-app/assets`). The images are unmodified copies: the logos and marks from `brand/logos/v1/PNG/Transparent/`, and `icon.svg`, `icon-48.png` and `apple-touch-icon.png` from `brand/app-icons/export/`. `Newsreader-Variable.woff2` is the app's `fonts/Newsreader-Variable.ttf` repackaged as WOFF2 with fontTools, with no other change; the font license is in `assets/Newsreader-OFL.txt`.

The app ships no italic, so `Newsreader-Italic-Variable.woff2` comes from the Google Fonts repository instead (`ofl/newsreader/Newsreader-Italic[opsz,wght].ttf`, version 1.003), repackaged the same way. The upright file in that directory is byte-identical to the app's, so the two are a matched pair. Only the home page headings use the italic.

The home page sets the name in Traditional Chinese, 茶藝師 (chá yì shī), in Noto Serif TC so the characters take Taiwan's standard forms. `NotoSerifTC-Chayishi.woff2` is the regular weight from the Google Fonts repository (`ofl/notoseriftc`, version 2.003) cut down to those three characters; add any new character to the file before using it. Its license is in `assets/NotoSerifTC-OFL.txt`.

`404.html` is the page GitHub Pages serves for a missing URL at any depth. Its small inline script points relative links at the site root, taken as the first path segment on a `github.io` project site and the domain root otherwise.

## Credits

See [Credits](credits.html) for the site’s bibliography. The site uses Ionicons; its license is included in `assets/Ionicons-LICENSE.txt`. The theme toggle icon is the Spin toggle from [toggles.dev](https://toggles.dev/toggles/spin) by Alfie Jones, written into the pages as plain SVG and CSS with no package; its license is included in `assets/ThemeToggles-LICENSE.txt`. [Donate icons created by Magnific - Flaticon](https://www.flaticon.com/free-icons/donate).

## Policy versions

The current policies are `terms.html` and `privacy.html`. Each version also has a permanent snapshot linked from `policy-history.html`. When revising either policy, retain existing snapshots, update the current page’s version and date, create a new snapshot of that version, and add it to the history page. Never overwrite a published snapshot.
