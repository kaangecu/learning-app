# Learning app

An offline-first web app with short lessons and checks for developers. Built with Vite, React and TypeScript.

```bash
npm install
npm run dev          # local development
npm test             # rules, content, and the app itself
npm run build        # production build with offline support, in dist/
npm run build:single # one HTML file for quick reviews, in dist-single/
```

## Where things are

- `content`: topics, lessons, questions, facts and their sources, apart from the app's code. Adding content touches only this folder.
- `src/content.ts`: where the app gets its content. `src/files.ts`: how the content is divided into files.
- `src/words.ts`: finds the technical words in a text.
- `src/App.tsx`: which screen is open. Four main screens sit in the bar at the bottom (`src/ui/Tabs.tsx`): Today (`Home.tsx`), Learn (topics and search), Practice (`Train.tsx`: mock test, questions, games) and You (progress, profile, settings). Other screens open on top, and back closes one at a time. Keep Today to about one phone screen: new things go to one of the other three, or to a page of their own.
- `src/screens`: all screens. A topic has its own page, `Topic.tsx`, with its lessons.
- `src/ui`: scenes, code, quiz and the interactive pieces used in lessons.
- `src/engine.ts`: when questions return, daily limits, streaks, points and strength. Pure functions, with tests. `LIMITS` holds the numbers to tune.
- `src/session.ts`: what Quick in shows today.
- `src/screens/Play.tsx`: the interactive lessons and the lively round of questions, listed for each topic on Practice. `src/play` holds one game per lesson, `src/rush.ts` the rules of Rush hour and `src/ui/sound.ts` the sounds. Lively lessons use the same sounds. The rest of the app is silent.
- `src/quiz.ts`: order and marking of answers. `src/mock.ts`: the mock test. `MOCK` holds its sizes, time and pass line.
- `src/reminder.ts`: the repeating calendar entry, as a Google Calendar link and as a file.
- `worker/index.ts`: checks who asks before a lesson is sent. `src/key.ts` and `src/ui/KeyForm.tsx` ask for a code or the key.
- `worker/people.ts`: the profiles: invites, devices, the copy of the progress, suggested topics. `src/me.ts` talks to it.
- `src/sync.ts`: keeps the copy up to date. `src/merge.ts`: joins the progress of two devices.
- `src/screens/Topics.tsx`: the first start and the choice of topics. `src/screens/People.tsx`: invites, for the owner only.
- `src/store.ts`: progress on the device, the place where a lesson was left, backup and restore.

## Adding content

Never reuse or change a question's `id`: progress is saved under it. When the right answer changes, write a new question.
A topic that teaches first gives its questions an `after` lesson, so Quick in and Practice introduce them only once that lesson is finished.
For a topic that is known already, set `asksFirst` on the lesson and `for` on each card. The lesson then opens with its questions and shows only the cards for the ones that were missed, as in `content/react`.
A topic with several lessons keeps one file per lesson, with its questions and quick facts, as in `content/agents`. `content/index.ts` sets the teaching order.

### A new topic

Add its id to `TopicId` in `content/types.ts` and an entry to `topics` in `content/index.ts`. The build then asks for a scene in `src/ui/Scene.tsx` and the colour under it in `src/screens/Home.tsx`. A software topic also goes into every focus.

A topic for a real exam gets `exam`: its size, its minutes and its parts, each with its weight and lessons. Lessons of other topics may count too, and stay where they are. The mock test then draws by weight, offers the real size and shows the result for each part. The AWS exam path (`saa`) is the example.

The exam path teaches the idea before the service: first the problem and how the solution works, then the AWS names, then the look-alikes. Each lesson has one `explain` card, a question to answer in one's own words before an example answer opens. Each part of the exam ends with a design case about the same ticket shop, which grows from part to part: musts, wishes, the way of one request, and why the other solutions lose. Exam technique comes last. The methods come from well-known courses and from research on learning; texts and questions are our own.

A topic that is not about software gets `everyday: true`. Whoever never chose topics keeps the software topics and finds it behind “Add a topic”. It opens only its own words: give them `in: '<topic>'` in `content/terms.ts`, so that “interest” or “state” do not get a meaning from code.

Every question has a `level` and a `know`, shown as a badge.

| `level` | Meaning |
| --- | --- |
| 1 | One basic idea or word |
| 2 | One idea, put to use |
| 3 | An everyday work situation: you must know why |
| 4 | A trap, or several ideas at once |
| 5 | A rare detail, or a senior interview question |

`know` says what to expect from someone with a few years of full-stack work: `new` (first meeting with the idea), `deeper` (used it, but not how it works) or `known` (everyday work). Rate the idea the question asks about, not the topic it sits in. Once a question was answered, the badge shows how that went instead.

Every question needs a hint, a reason and a source. Open each source, compare it with the content, then update `CHECKED` in `content/sources.ts`.
The app is readable by anyone with its address, so keep personal details out of the content.

### How it reaches the phone

`npm run build` writes each lesson, with its questions and facts, to `dist/lessons/lesson-<id>.json`, and the shared parts (words, clips, animations, and an index with the teaching order) to files next to it. All of them are part of the offline copy. After a change, a phone downloads only the files that changed. Import content in the app from `src/content.ts` and never from `content`, except for types, or it ends up in the app's code. `npm run check:offline` fails when that happens.

### The key

Lessons are sent only to a browser that has entered the key or belongs to an invited person. The key is the secret `LESSON_KEY` in Cloudflare (Workers & Pages, learning-app, Settings, Variables and Secrets) and never appears in this repository. While it is not set, the lessons are open, and that includes the previews of pull requests. A browser remembers it for a year from its last online start, and a new key makes every device ask again. An installed app keeps working offline without it, but gets no new lessons. While the key is not set there are no profiles either. This keeps bots away from the app only: the content in this repository is public.

## Profiles

- **The owner** is whoever enters the key and makes the first profile. The key opens the same profile on another device.
- **Everyone else** joins with an invite: a link with a code that works once, for 14 days. It is stored only as a hash. A second device gets a code that works for 15 minutes. After that a cookie remembers the device.
- **Data**: names, sign-ins, progress and suggested topics are in one SQLite Durable Object, class `People`. It is part of Cloudflare's free plan, needs no setup and is created by the first deploy. Each preview of a pull request gets an empty one of its own. Never put names of people into this repository.
- **The device leads.** The app works without a connection, and the copy follows about 15 seconds after a change. `merge` compares both sides with what they had when they last met, so everything counts once. A new field in `Progress` needs a line in `merge`, or the value of this device wins.
- **Topics**: `mine` in the progress holds the chosen ones and how well they are known. `null` means all, which is how the owner starts. `src/session.ts` decides from it what may be asked: `new` reads first, `well` is asked first. A new topic shows up in the choice once it has a lesson.

`src/profiles.test.tsx` runs the app of several devices against the real server code. To try it by hand, run `npx wrangler dev --env-file <file with LESSON_KEY=...>`.

## Interactive lessons

Each one is a game with goals, then two questions that a player can answer from what happened. The texts, goals and questions are in `content/plays.ts`, the game is a component in `src/play`, listed in `src/play/index.ts`. A game calls `win` with the id of a goal once it is reached. `src/play/play.test.tsx` plays every goal in order, so add the way to reach a new one there. Finished ones are saved with the progress under their `id`, so never reuse an `id`.

Some games are shared and need only content. Their rounds are in `content/games`, one file per topic, and each round is one goal:

- `sort`: cards go into two to four boxes. Stars mark the words that decide. A card can be a code snippet. Works for things that are easily mixed up and where one sentence decides.
- `fix`: several parts go to one problem, and only the right combination solves it. `still` says what stays wrong while a part is missing.
- `shape`: one piece fits several holes, and all have to be found.
- `brew`: two things make a new one that joins the shelf. The order says what is needed, and tries are limited, so trying everything gets nobody far.
- `door`: one rule, and guests who may come in or not. For anything that checks exactly: types, schemas, policies, patterns. With `plain: true` the rule and the guests are sentences and not code.
- `wish`: a request to a model with gaps. Exactly one sentence closes each gap, and the others get an answer from the genie.
- `change`: lines of code or facts, of which one is changed to get a wanted result. At least one possible change must be of no use.
- `group`: four times four words. Check that no word fits two groups.

The tests play every round, also with mistakes, so a new round needs no test of its own. A lesson can hold one round as a card: `{ kind: 'play', title, text, play, round }`. Cards stand still unless the player switches on moving cards, and every drag also works by tapping.

## Lively lessons

A lesson with `lively: true` takes short cards and questions in turn, with motion and sound. Someone who chose “well” for the topic is asked first, and sees the card only after a mistake. To write one: a cover, then one short card for each question with the question's id in `for`, in the same order as `check`, then a recap. Three to five pairs fit into a few minutes. `content/aiuse/fake.ts` is an example.

## How sure are you?

A question with `sure: true` asks how sure the learner is before it shows the answer. Use it only where the obvious answer is often wrong, such as the output of a snippet or a common belief, and on few questions. The counts are in the progress under `sure`, and "Your progress" shows them after five answers.

## Video clips

`content/clips.ts` lists parts of YouTube videos with a question and a written answer. Videos stream from YouTube and are never stored, because its terms forbid that, so the written answer covers offline use. Nothing is requested from YouTube until someone taps play. A clip with a `lesson` appears there before the questions, or last in a lesson that asks first. The Watch screen shows clips not yet marked as watched. That mark is saved with the progress under the clip's `id`, so never reuse an `id`.

## Words and comparisons

Every technical word used in the content needs an entry in `content/terms.ts`: a plain meaning and a comparison from daily life or another technology. The app then makes it tappable by itself. Questions and facts also need a `like`, and `spoils` lists terms that would give a question's answer away.

## What can be tapped

Raised with an edge means tap, flat on the page means read, and a dotted underline means a word with a meaning. Keep it that way: give a new button one of the classes in the list at the end of `src/style.css`, and never put plain text in a filled box.

## Checks

Every pull request, and every change to `main`, runs `.github/workflows/ci.yml`: lint, tests, type-check, build, a check that every file works offline, and a dependency audit.
`content/content.test.ts` fails when a question cannot be answered or a lesson points at something missing.
`src/app.test.tsx` opens the real app in a simulated browser and taps through what must not break: saved progress, backup and restore, every question, every lesson, a day with Quick in, the mock test, playgrounds and clips. New questions and lessons are covered by themselves. It cannot see layout or styling.
Before pushing, run `npm run lint && npm test && npm run build && npm run check:offline`.
