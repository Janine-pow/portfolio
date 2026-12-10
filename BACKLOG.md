# Backlog

## Colorful design (parked)

The retro "Colorful" design (80s sunset, script headings, offset shadows) is switched off for now. The site always shows the Clean design and the design switch in the corner is hidden.

All of its code is still in the project, so it can come back at any time:

- Styles: `src/style.css` and the per-page CSS files are the Colorful base; `src/clean.css` layers Clean on top via `html.clean`.
- Switch: `src/design.ts`, controlled by `COLORFUL_ENABLED`.

To bring it back:

1. In `src/design.ts`, set `COLORFUL_ENABLED = true`.
2. In the `<head>` of every page, replace the one-line `classList.add("clean")` script with the original script kept in the comment right below it.
3. Check every page in both designs (desktop and mobile), since pages changed after it was parked were only checked in Clean.
