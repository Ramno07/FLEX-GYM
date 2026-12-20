# FLEX Gym

[Open the exercise library](https://ramno07.github.io/FLEX-GYM/)

FLEX Gym is a bilingual training reference with 58 short videos across six muscle groups. Choose a region on the front or back muscle map, filter by equipment or muscle, and play a demonstration. The Romanian deadlift appears under both Legs and Back.

English and Arabic layouts, light and dark themes, bookmarks, and reduced-motion preferences work without an account. The browser stores bookmarks, language, and theme on the current device.

## Run locally

Start an HTTP server at the repository root. No build step or package installation is needed.

```sh
python3 -m http.server 3000
```

Open [localhost on port 3000](http://localhost:3000/). JavaScript modules require HTTP.

## Project files

| File | Purpose |
| --- | --- |
| `index.html`, `style.css` | Page structure, responsive layout, themes and motion |
| `app.js` | Navigation, search, filters, bookmarks and the video player |
| `map.js` | Tappable regions aligned to the front and back anatomy illustration |
| `exercises.js` | Exercise names in both languages, video IDs, equipment, durations and cover images |
| `ui.js` | Interface translations and SVG icons |
| `body-parts/` | Compatibility links for older pages and section bookmarks |
| `videos/` | H.264 MP4 playback copies and original MOV files |
| `images/`, `fonts/` | Illustrations, covers, identity and local fonts with license texts |

The map and thumbnail sheets are generated illustrations. The original videos supply the demonstrations. Each cover sheet contains nine tiles numbered left to right, starting at 1. The MP4 file name without its extension is the exact, case-sensitive video ID. The player fits the centered landscape demonstration inside the original portrait frame. No video is fetched until someone plays it.

## Check and publish

Run the catalog checks with Node.js 22.12 or later.

```sh
node tests/library.test.mjs
git diff --check
```

When changing `style.css`, update its version in `index.html` so returning visitors get the new styles. The test prints the exact link to use if the current one is stale.

Before publishing, try both languages and themes at desktop and phone widths. Verify a tap starts playback, the close button stops it, and the map, filters and bookmarks still work. Check [a legacy link](https://ramno07.github.io/FLEX-GYM/body-parts/chest.html#upper) and [a direct link](https://ramno07.github.io/FLEX-GYM/#legs/quads).

GitHub Pages publishes from the root of `main`. Push a reviewed change to that branch or merge a pull request into it. GitHub builds the site automatically. Check the [Pages deployment](https://github.com/Ramno07/FLEX-GYM/actions) and open the live link above. To undo a release, revert the relevant commit and push the revert. Keep deployed asset paths relative so they resolve under `/FLEX-GYM/`.

The Pages configuration excludes source MOVs, unused legacy previews and development files. The compressed videos remain on GitHub. No external video host or database is required.

## Credits

[FLEX Gym](https://www.instagram.com/flexgymsport/) · Built by [RAMIN](https://www.instagram.com/_.ramn.__/)

Anton, Barlow Condensed, DM Sans and Noto Sans Arabic are bundled under the SIL Open Font License. Media rights remain with their respective owners.
