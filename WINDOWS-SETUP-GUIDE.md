# Grow With Sujita — Windows Setup Guide

This ZIP contains both the editable source code and a ready-built copy of the website.

## Folder overview

- `dist` — the complete ready-built website.
- `src` — the editable logo, styles, JavaScript, and included font archive.
- `build.mjs` — the website content and page generator.
- `package.json` — the commands used to build and preview the site.
- `.openai/hosting.json` — the existing Sites hosting configuration.

## Open the website on Windows

The recommended method uses Node.js because it preserves navigation between all pages.

1. Extract the ZIP by right-clicking it and choosing **Extract All**.
2. Install the current LTS version of Node.js from <https://nodejs.org/> if it is not already installed.
3. Open the extracted `Grow-With-Sujita-Website` folder.
4. Right-click an empty area inside the folder and choose **Open in Terminal**.
5. Run:

   ```powershell
   npm run preview
   ```

6. Open <http://127.0.0.1:4173> in a browser.
7. Press `Ctrl+C` in the terminal when you want to stop the preview.

No package installation is required for the preview command.

## Edit and rebuild the website

1. Edit the shared content and page structure in `build.mjs`.
2. Edit the design in `src/styles.css`.
3. Edit interactions in `src/site.js`.
4. Rebuild the ready-to-use `dist` folder:

   ```powershell
   npm run build
   ```

5. Preview the rebuilt site with `npm run preview`.

## Fonts

- Local archive copies of **Kotta One** and **Sacramento** are included in `src/fonts`.
- The current website loads these two fonts from Google Fonts when an internet connection is available.
- **Azalea is not included** because its font file was not supplied. Description text is configured to prefer Azalea and falls back to a clean system font. To make the export fully self-contained with Azalea, add a licensed `Azalea.woff2` file and update the font declaration in `src/styles.css`.

## Important note about the contact form

The consultation form currently performs browser-side validation but does not send submissions. A real form service or delivery endpoint must be connected before it can receive inquiries.
