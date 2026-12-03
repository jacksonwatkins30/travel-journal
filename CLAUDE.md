# Jackson's Travel Log

Jackson's travel journal: https://jacksonwatkins30.github.io/travel-journal

## Pages
Nav order: Overview (`index.html`) · The Trail (`trail.html`) · States Visited (`states.html`) · New York City (`nyc.html`) · Gallery (`gallery.html`). The Overview is the hero plus four boxes, each linking to a page: Trips Logged → Trail, States Visited All-Time → States, Currently Living In… → NYC, Next Up → the next trip on the Trail. Link to a trip with `trail.html?trip=<id>`. Footer on every page: "Not all who wander are lost."

## Adding or updating a trip
Edit `data/trips.json`. Each trip:
- `title`, `place`, `when` (the date text shown), `blurb`
- `start` / `end` (`YYYY-MM-DD`) once dates are booked; they drive "Been there" vs "Coming up" and the countdown. Use `sort` (a rough date) for trips without exact dates, or `done: true` for past trips without dates.
- `states`: two-letter codes the trip touched, e.g. `["TX"]` (highlights them on the map for that year)
- `year`: only needed when a trip has no `start`/`sort` date; it decides which year button the trip shows under
- optional: `nights`, `miles`, `runs`, `highlights` (list), `photos`
- photos: drop images in `photos/` and list them, e.g. `"photos": [{"src": "photos/tahoe-1.jpg", "caption": "First chair"}]`

## States map
`states.html` is a separate page with a 3D map (three.js from jsDelivr, falls back to a flat SVG map without WebGL). The home page shows only the States Visited card, which links to it.
`data/visited.json` → `visited` is the list of states lit up for everyone (DC lights up but doesn't count toward 50). The map is read-only on the site; Jackson asks Claude to add or remove states, which means editing `visited`. Shapes: `data/us-states.json`, US Census Bureau boundaries via us-atlas (ISC).

## Cities
`data/cities.json`: `{name, st, lat, lon}` per city; the states page projects lat/lon onto the map (Albers USA, same as the state shapes) and drops a pin. Add a city by appending a line.

## Gallery
`gallery.html` shows one photo album per past trip (from `data/trips.json`), grouped by year. An album is the trip's `photos` list; drop images in `photos/<trip-id>/` and list them on the trip. Each trip on the Trail links to `gallery.html#<trip-id>`.

## New York City
`nyc.html` showcases things done in NYC, from `data/nyc.json`. Each entry: `id`, `title`, `when` (text shown), `date` (`YYYY-MM-DD`, for sorting), `where`, `category` (Sports, Eats & Drinks, Runs, Culture, Nights Out, Only in NYC), `blurb`, optional `highlights` and `photos` (put images in `photos/nyc/`).

## Style (Blue Hour)
Shared look lives in `assets/blue-hour.css` (colors, Bebas Neue + Manrope type, nav, banners, stat cards, widescreen trip cards, buttons, footer); every page links it and keeps only its own page styles inline. `assets/scenes.js` draws a twilight stand-in scene (mountain, lake, coast, tropic, city or home, picked from the trip's title/place) for any trip without a photo; real photos replace it automatically.

## Home-screen app icon
`assets/icon.svg` is the app tile (Blue Hour road trip: winding road, taillights, snowcapped ridge, evening star). PNGs are rendered from it: `apple-touch-icon.png` (180, iPhone), `assets/icon-192.png` and `assets/icon-512.png` (Android, via `manifest.webmanifest`). After editing the SVG, re-render with `rsvg-convert -w <size> -h <size>`. Every page's `<head>` links the icon, touch icon and manifest; home-screen name is "Travel Log".
