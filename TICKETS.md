# TICKETS

## Ticket 1: Project Scaffolding & Navigation Shell

**Status:** Done

**Goal:**
Stand up a runnable Expo + TypeScript app with a two-tab navigation shell matching the two core features (Active Timers, Manage Projects). No timer logic or CRUD yet — just the skeleton everything else will be built into.

**Details:**
- Initialize the project with Expo (TypeScript template), e.g. `npx create-expo-app . --template` (blank TypeScript template).
- Add tab navigation (React Navigation's bottom tabs is the standard choice) with two tabs:
  - "Active Timers"
  - "Manage Projects"
- Each tab renders a minimal placeholder screen (e.g. just a `<Text>` with the screen name) — no real UI yet.
- Confirm the app runs on at least one platform (iOS simulator, Android emulator, or Expo Go on a physical device).
- Keep dependencies minimal — just what's needed for navigation, nothing speculative.

**Acceptance criteria:**
- [x] `npx expo start` runs without errors
- [x] App launches to a bottom-tab layout with exactly two tabs: "Active Timers" and "Manage Projects"
- [x] Tapping between tabs switches screens with no crashes or warnings in the console
- [x] Project uses TypeScript (`.tsx` files, `tsconfig.json` present)
- [x] No timer or project-CRUD logic included yet — placeholders only

---

## Ticket 2: Manage Projects — Data Model & CRUD

**Status:** Todo

**Goal:**
Replace the placeholder "Manage Projects" screen with a working CRUD UI, backed by local persistence via `AsyncStorage`. This becomes the source of truth the Active Timers tab will read from in a later ticket.

**Details:**
- Define the `Project` type per the data model draft: `id`, `name`, `code`.
- Use `@react-native-async-storage/async-storage` to persist an array of projects as JSON (read on app start, write on every change).
- Build the UI on the Manage Projects screen:
  - List of existing projects
  - A way to add a new project (name + code)
  - A way to edit an existing project's name/code
  - A way to remove a project
- Keep it minimal — no extra fields, no styling polish, no confirmation dialogs beyond what's trivially easy.
- Out of scope: anything related to timers/Active Timers tab — this ticket is Manage Projects only.

**Acceptance criteria:**
- [ ] Can add a new project with name + code, and it appears in the list
- [ ] Can edit an existing project's name/code
- [ ] Can remove a project from the list
- [ ] Projects persist after fully closing and reopening the app
- [ ] No Active Timers functionality included yet
