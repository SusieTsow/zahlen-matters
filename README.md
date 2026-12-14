# Zahlen Matters

A React + Vite web app for practising German number listening comprehension.

Listen to spoken German numbers, enter the corresponding digits, check your answers, and review feedback in English.

## Live Demo

**[Try Zahlen Matters](https://susietsow.github.io/zahlen-matters/)**

## Features

- Seven exercise categories: 24-hour time, conversational time, dates, years, money, phone numbers, and large numbers / percentages.
- Browser-based text-to-speech using the Web Speech API, with German voice selection and adjustable speed.
- Optional sentence context, replay, answer checking, and reveal-answer flow.
- Per-category accuracy and reaction-time statistics.
- Recent mistakes list (up to eight entries).
- Settings and learning progress persisted in `localStorage`.
- Responsive layout with light and dark system theme support.

## Tech Stack

- React 18
- Vite
- JavaScript (ES modules)
- CSS
- Web Speech API
- localStorage

## Requirements

- Node.js 20.19+ or 22.12+ recommended.
- A modern browser with Web Speech API support. German voices depend on the operating system and browser.

## Getting Started

Clone the repository and install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite.

## Production Build

Build the application:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

The production files are generated in `dist/`.

## Deployment

The application is deployed to GitHub Pages using GitHub Actions.

Every push to the `main` branch triggers the deployment workflow automatically.

## Notes

- Speech synthesis voices are provided by the user's browser and operating system. The app does not download or bundle audio files.
- Learning progress and settings are stored locally in the current browser using `localStorage` and are not synced between devices.
