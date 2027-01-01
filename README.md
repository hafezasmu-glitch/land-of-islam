<div align="center">

<img src="https://i.postimg.cc/sxKPf81D/Land-of-Isalm-Logo.png" alt="Land of Islam logo" width="96">

# Land of Islam

### Learn Islam • Live Islam • Share Islam

A modern, multilingual Islamic learning platform for reading, learning, and reflection through the Qur'an, authentic Hadith, duas, Islamic history, and carefully referenced educational resources.

[![Live Website](https://img.shields.io/badge/Live_Website-Visit-0E4B3A?style=for-the-badge&logo=netlify&logoColor=white)](https://land-of-islam.netlify.app/)
[![Languages](https://img.shields.io/badge/Languages-BN_•_EN_•_AR-C9A24B?style=for-the-badge)](#languages)
[![PWA](https://img.shields.io/badge/PWA-Offline_Ready-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)](#progressive-web-app)

</div>

## Overview

Land of Islam presents Islamic knowledge in a calm, accessible, and responsive interface. The experience supports Bangla, English, and Arabic, including right-to-left Arabic layouts, light and dark themes, search, bookmarks, sharing, and offline access.

## Key Features

- Complete Qur'an browser with Arabic text and Bangla/English translations
- Six hadith books by chapter: Bukhari, Muslim, Abu Dawud, Tirmidhi, Nasai and Ibn Majah
- Dua and daily-amal collections
- Islamic history timeline
- Lives of the Prophets and Messengers
- Referenced Islamic knowledge articles
- Interactive Islamic quiz
- Digital Tasbih with targets, sound, and vibration controls
- The 99 Names of Allah
- Global search, bookmarks, copy, and share tools
- Mobile-first responsive design with light and dark themes

## Languages

- বাংলা — default interface
- English
- العربية — with RTL support

## Progressive Web App

The project includes:

- Web app manifest
- Service worker
- Offline data storage
- Installable application icons
- Offline-aware Qur'an, Hadith, dua, bookmark, and interface support

## Data Sources

The website identifies and displays its sources within the relevant content areas. Live Qur'an data is loaded from Al Quran Cloud, while Hadith and dua content use their cited collections and references.

## Contact Privacy

The public repository does not contain a private WhatsApp destination number. The contact form fails safely until `WHATSAPP_NUMBER` is set as an environment variable where the site is hosted.

## Project Structure

```text
.
├── index.html
├── assets/            styles, scripts and data
├── offline-db.js
├── offline-manager.js
├── service-worker.js
├── manifest.webmanifest
├── icons/
├── scripts/build.js   copies the public files to dist/ and writes the settings
├── supabase/          database for optional accounts
└── docs/
```

## Run Locally

Because service workers require an HTTP origin, serve the folder through a local web server instead of opening `index.html` directly.

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Live Project

[https://land-of-islam.netlify.app/](https://land-of-islam.netlify.app/)

---

<div align="center">

Built with care for accessible Islamic learning.

</div>
