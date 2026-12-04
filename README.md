# Syria Tourist Guide

A bilingual (Arabic / English) guide to Syria's 14 governorates and six UNESCO World Heritage sites. It is a web app, an installable PWA that works offline, and a free Android APK.

- Live: https://anas379110.github.io/Syria-Tourist-Guide-Platform/
- Android APK: https://github.com/Anas379110/Syria-Tourist-Guide-Platform/releases/latest/download/syria-guide.apk (debug-signed: allow install from this source)

## Content and sources
- 14 governorates: capital, a short note on geography and history, and main places. Source for each: its Wikipedia page, linked on every card. The text was drafted from those pages by a free AI model (Gemini) restricted to the page text, then checked by hand.
- 6 World Heritage sites: Damascus, Bosra, Palmyra, Aleppo, Crac des Chevaliers and Qal'at Salah El-Din, Ancient Villages of Northern Syria. Source: https://whc.unesco.org/en/statesparties/sy/
- Map links go to OpenStreetMap search.
- No opening hours, phone numbers or prices, because they are not confirmed by an official source.

## Stack
Static HTML, CSS and JavaScript in `docs/`, a service worker for offline use, nginx in Docker, Capacitor to wrap the PWA as an APK in GitHub Actions.

## Run
```
docker compose up --build   # http://localhost:8080
```
Workflows: `docker` builds and smoke-tests the image; `android-apk` builds the APK on a `v*` tag and publishes it as a release.

## Roadmap (future development, not started)
- Official tourism-board sources for opening hours and contacts, once verified.
- Photos with clear licences.
- More places per governorate, with an offline map.
- Signed release APK.

The earlier plan (Next.js, Flutter, PostgreSQL) is in `TECHSTACK.md` and is not part of this version.
