# Syria Tourist Guide

A bilingual (Arabic / English) web guide to Syria's six UNESCO World Heritage sites.

Live: https://anas379110.github.io/Syria-Tourist-Guide-Platform/

## What it has
- Six sites: Ancient City of Damascus, Bosra, Site of Palmyra, Ancient City of Aleppo, Crac des Chevaliers and Qal'at Salah El-Din, Ancient Villages of Northern Syria.
- Arabic (RTL) and English (LTR) with a language switch, search, and map links to OpenStreetMap.
- Each site links to its UNESCO page. The text is adapted from those pages: https://whc.unesco.org/en/statesparties/sy/
- No opening hours, phone numbers or prices, because they are not confirmed by an official source.

## Stack
Static HTML, CSS and JavaScript in `docs/`, served by nginx in Docker.

## Run
```
docker compose up --build   # http://localhost:8080
```
The `docker` GitHub Actions workflow builds the image, starts it and checks the page and data.

The earlier plan (Next.js, Flutter, PostgreSQL) is in `TECHSTACK.md` and is not part of this version.
