# Task Manager — React Native (Expo)

A small task manager for Android, iOS and the web built with Expo SDK 53 and React Navigation
(native stack). Five screens, shared task state through React context, no backend.

## Features

- Login and sign-up screens with validation (demo auth — any email/password opens the app)
- Task list with remaining count, empty state and delete
- Add-task screen (title, notes, due date)
- Task detail screen to edit a task, toggle it done or delete it
- Task state shared across screens with a React context store

## Run it

```bash
npm install
npx expo start           # press a / i / w, or scan the QR code with Expo Go
```

Or target a platform directly:

```bash
npm run android
npm run ios
npm run web
```

## Verify the build

```bash
npx expo export --platform android --output-dir dist-export
```

This bundles the app with Metro and writes a static export — a quick way to prove the code
compiles without an emulator.

## Project layout

```
App.js                  Navigation container, stack routes, TaskProvider
index.js                Expo entry point
src/store.js            Context store: tasks + add / toggle / update / delete
screens/
  LoginScreen.js
  SignupScreen.js
  TaskListScreen.js
  TaskDetailScreen.js
  AddTaskScreen.js
```

## Notes

- Tasks live in memory only; they reset when the app reloads. Swap the context for
  `@react-native-async-storage/async-storage` or a backend to persist them.
- Authentication is a UI demo, not a real login system.
- `react-native-vector-icons` is installed but not used; the UI uses plain text glyphs so there is
  nothing to link natively.
