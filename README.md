# Zahlen-Matters

A React + Vite app for practising German number listening comprehension. The learner listens to a spoken number, enters the digits, checks the answer and reviews feedback in Chinese.

## Features

- Seven exercise categories: 24-hour time, conversational time, dates, years, money, phone numbers, and large numbers / percentages.
- Browser text-to-speech using the Web Speech API, with German voice selection and adjustable speed.
- Optional sentence context, replay, answer checking, and reveal-answer flow.
- Per-category accuracy and reaction-time statistics.
- Recent mistakes list (up to eight entries).
- Settings and learning progress persisted in `localStorage`.
- Responsive layout and light/dark system theme support.

## Requirements

- Node.js 20.19+ or 22.12+ recommended.
- A modern browser with the Web Speech API. German voices depend on the operating system and browser.

## Getting started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Tech stack

- React 18
- Vite
- JavaScript (ES modules)
- CSS
- Web Speech API
- localStorage

## Notes

Speech synthesis voices are provided by the user's browser / operating system. The app does not download or bundle audio files. Progress is stored locally in the current browser and is not synced between devices.
