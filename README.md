# Learning app

An offline-first web app with short lessons and checks for developers. Built with Vite, React and TypeScript.

```bash
npm install
npm run dev          # local development
npm run build        # production build with offline support, in dist/
npm run build:single # one HTML file for quick reviews, in dist-single/
```

## Where things are

- `src/content`: topics, lessons, questions, facts and their sources. Adding content touches only this folder.
- `src/screens`: home, lesson, Quick in and practice.
- `src/ui`: scenes, code, quiz and the interactive pieces used in lessons.
- `src/store.ts`: progress on the device. Kept apart from content so it can sync to a server later.

## Adding content

Every question needs a hint, a reason and a source. Open each source, compare it with the content, then update `CHECKED` in `src/content/sources.ts`.
The app is readable by anyone with its address, so keep personal details out of the content.

## Checks

Every pull request, and every change to `main`, runs `.github/workflows/ci.yml`: lint, tests, type-check, build, a check that every file works offline, and a review of changed packages for known serious problems.
`src/content/content.test.ts` fails when a question cannot be answered or a lesson points at something missing.
Before pushing, run `npm run lint && npm test && npm run build && npm run check:offline`.
