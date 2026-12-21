# Zahlen Matters

A browser-based German number listening practice app built with React, TypeScript, and Vite.

Listen to a generated German number in a realistic sentence, type the corresponding digits, and review immediate feedback, correct answers, and reaction time.

## Live Demo

🚀 [Zahlen Matters](https://susietsow.github.io/zahlen-matters/)

## Features

- Random practice questions across eight categories:
  - 24-hour times
  - conversational times
  - dates
  - years
  - decades
  - Swiss francs or euros
  - Swiss telephone numbers
  - large numbers and percentages
- Browser text-to-speech through the Web Speech API
- Automatic German voice selection with a German voice picker
- Adjustable speech speed and optional sentence context
- Replay, answer checking, reveal-answer, and keyboard controls
- Correct-answer feedback with explanations and reaction-time tracking
- Per-category accuracy and average reaction time
- Recent mistake review, limited to the eight most recent entries
- Practice settings and progress saved in `localStorage`
- Accessible light/dark mode switch, with system-theme following until a choice is saved
- TypeScript types shared across components and generated questions

## Tech Stack

- React 18
- TypeScript 7
- Vite 5
- SCSS partials in `src/styles/`, compiled with `sass-embedded`
- Web Speech API
- localStorage
- GitHub Pages with GitHub Actions

## Requirements

- Node.js 22 or newer
- A modern browser with Web Speech API support
- A German speech voice installed or provided by the browser and operating system

Chrome, Edge, and Safari generally provide the best Web Speech support. Available voices vary by system and browser.

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite.

## Scripts

```bash
npm run dev       # Start the Vite development server
npm run typecheck # Run the strict TypeScript checker
npm run build     # Create a production build in dist/
npm run preview   # Preview the production build locally
```

## Project Structure

```text
src/
  App.tsx                 # Application state and practice flow
  main.tsx                # React entry point
  types.ts                # Shared TypeScript types
  styles/
    main.scss             # SCSS entry point
    abstracts/            # Breakpoints and mixins
    base/                 # Reset, typography, and theme
    layout/               # Page layout and responsive rules
    components/           # Component styles
  components/             # Practice UI components
  hooks/useVoices.ts      # German speech voice discovery
  utils/generators.ts     # Random question generation
  utils/germanNumbers.ts  # German number and ordinal conversion
  utils/helpers.ts        # Parsing and formatting helpers
  utils/sentenceTemplates.ts # Sentences used for generated questions
```

## Practice and Persistence

The app records:

- Selected practice categories
- Speech voice and speech speed
- Sentence-context preference
- Per-category questions, correct answers, and reaction counts
- Up to eight recent mistakes

Progress and settings are stored in the browser under `zahlen-hoeren-v1`. They are not synchronized across devices.

Use **Clear** in the Progress panel to remove saved statistics and mistakes.

## Fonts

The interface uses Radley and Nunito, self-hosted via Fontsource. The app does not send font requests to Google.

## Deployment

Pushes to `main` trigger the GitHub Actions deployment workflow. The workflow installs dependencies, builds the app, and publishes `dist/` to GitHub Pages.

## Contributing

Contributions are welcome, whether it is a bug report, a new question category, or a better German number rule.

1. Open an issue first if the change is large, so we can discuss it.
2. Fork the repository and create a branch for your change.
3. Run `npm run typecheck` and `npm run build` before committing.
4. Open a pull request with a short description of what changed and why.

Commit messages follow the conventional style, for example `fix: correct year reading for 1100` or `refactor: simplify time parsing`.
