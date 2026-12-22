A countdown timer app built with **React** and **TypeScript**. Add as many named timers as you like, start or stop them all with one button, and delete them once they finish.

Built by **Precious Emmanuel** while learning TypeScript for frontend development, using basic types and props rather than advanced polymorphic patterns.

---

## Features

- **Add timers** with a name and a duration in seconds.
- **Form validation:**
  - Both fields are required.
  - Duration must be a number greater than 0.
  - Inline error messages tell the user what to fix.
  - The Add Timer button is disabled while a field is empty.
- **Global Start / Stop button** in the header controls every timer at once.
  - Green "Start Timers" when paused, red "Stop Timers" when running.
- **Live countdown** that ticks once per second and never goes below zero.
- **mm:ss display**, for example `01:15`.
- **Done state:** when a timer reaches zero, the card shows "Done".
- **Delete icon** appears only on finished timers, with a confirmation prompt before removing.
- **Empty state message** when there are no timers yet.
- **Warning box** when the list gets long (4 or more timers).
- **Responsive grid layout** for the timer cards.

---

## Tech Stack

| Tool         | Purpose                           |
| ------------ | --------------------------------- |
| React        | UI components and state           |
| TypeScript   | Static typing for props and state |
| Vite         | Dev server and build tool         |
| react-icons  | Trash icon (`FaTrash`)            |
| CSS          | Component and layout styling      |
| ESLint       | Code linting                      |
| Github Pages | Deployment                        |

---

## Getting Started

### Prerequisites

- Node.js (a current LTS version is recommended)
- npm

### Installation

```bash
# clone the repository
git clone https://github.com/oeprxc/timer.git

# go into the project folder
cd timer

# install dependencies
npm install
```

### Run in development

```bash
npm run dev
```

Then open the local URL shown in the terminal (usually `http://localhost:5173`).

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

---

## How to Use

1. Type a **name** and a **duration** in seconds, then click **Add Timer**.
2. Add as many timers as you want. They stay paused at first.
3. Click **Start Timers** in the header. Every timer counts down together.
4. Click **Stop Timers** to pause them all. Click Start again to resume from where they stopped.
5. When a timer reaches zero, its card shows **Done** and a trash icon.
6. Click the trash icon and confirm to remove the finished timer.

---

## Project Structure

```
timer/
├── public/
├── src/
│ ├── Components/
│ │ ├── AddTimer.tsx / AddTimer.css # Form with validation
│ │ ├── Header.tsx / Header.css # Title and Start/Stop button
│ │ ├── InfoBox.tsx / InfoBox.css # Warning message box
│ │ ├── Timer.tsx # A single timer card
│ │ └── Timers.tsx / Timers.css # Grid of timer cards
│ ├── App.tsx # State and countdown logic
│ ├── App.css
│ ├── index.css
│ └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── eslint.config.js
```

---

## How It Works

### State (in `App.tsx`)

- `timers`: an array of `Timer` objects.
- `isRunning`: a boolean that says whether the countdown is active.

```ts
export type Timer = {
  id: string;
  name: string;
  duration: number;
  remaining: number;
};
```

`duration` is the starting time and never changes. `remaining` is what counts down.

### Countdown

A single `useEffect` in `App` handles every timer:

- If `isRunning` is false, it does nothing.
- If true, it starts one `setInterval` that fires every second.
- Each tick uses the functional form of `setTimers` and `map` to subtract 1 from every timer's `remaining`, using `Math.max(..., 0)` so it never goes negative.
- The cleanup function calls `clearInterval`, so intervals never pile up when the button is toggled.
- The dependency array is `[isRunning]`.

### Props flow

- `App` passes `isRunning` and `onToggle` to `Header`.
- `App` passes `onAdd` to `AddTimer`, which sends back a name and a numeric duration.
- `App` passes `timers` and `onDeleteTimer` to `Timers`, which renders a `Timer` card for each item.

---

## What I Learned

- Typing props with TypeScript `type` aliases, including `children: ReactNode`.
- Typing events such as `SubmitEvent<HTMLFormElement>`.
- Controlled inputs with `useState`.
- Form validation: trimming, empty checks, converting strings to numbers, and handling `NaN`.
- Updating state immutably with the functional form of `setState`, `map`, and `filter`.
- Setting up and cleaning up an interval inside `useEffect`.
- Conditional rendering with ternaries and `&&`.
- Lifting state up and passing callbacks down through components.
- Deliberately skipping advanced patterns (polymorphic components, advanced wrappers) until a project needs them.

---

## Author

**Precious Emmanuel**

GitHub: [github.com/oeprxc](https://github.com/oeprxc)
