# goit-js-hw-12-countries

Country search application built with
[parcel-project-template](https://github.com/goitacademy/parcel-project-template).

## Features

- Search countries by full or partial name using the official
  [Rest Countries](https://restcountries.com/) dataset (`countriesV3.1.json`,
  the same response shape as the `/v3.1/name` endpoint).
- Requests are debounced by `500 ms` with
  [`lodash.debounce`](https://www.npmjs.com/package/lodash.debounce).
- If more than 10 countries match, a
  [PNotify](https://github.com/sciactive/pnotify) notification asks for a more
  specific query.
- If 2–10 countries match, a list of country names is rendered.
- If exactly one country matches, its name, capital, population, languages and
  flag are displayed.

## Note about the Rest Countries API

The legacy endpoints (`/v1`–`/v4`, including `/v3.1/name` and `/v2/name`) were
deprecated and shut down in 2026. The new `/v5` API requires a private API key,
which cannot be safely exposed in a static GitHub Pages app.

Because of that, `fetchCountries(searchQuery)` fetches the official Rest
Countries dataset from the jsDelivr CDN (once per session) and filters it by
common or official country name. It keeps the required signature and returns the
same country objects as the old `/v3.1/name` response: `name`, `capital`,
`population`, `languages` and `flags`.

## Project structure

```
src/
  css/styles.css
  images/favicon.svg
  fetchCountries.js
  index.html
  index.js
```

`fetchCountries.js` has a default export:

```js
fetchCountries(searchQuery); // => Promise<Array<object>>
```

## Getting started

```bash
npm install
npm start
```

## Build

```bash
npm run build
```

## Deploy to GitHub Pages

1. Replace `your-username` in the `homepage` field of `package.json` with your
   GitHub username.
2. Run:

```bash
npm run deploy
```

## Links

- Source code: `https://github.com/your-username/goit-js-hw-12-countries`
- Live page: `https://your-username.github.io/goit-js-hw-12-countries/`
