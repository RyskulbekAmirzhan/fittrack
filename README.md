# FitTrack

FitTrack is a single-page React application: a food diary with calorie and macro counting (protein, fat, carbs), a workout catalogue with a weekly plan, and a weight journal.

**Problem.** People who start training often do not know how much they really eat. FitTrack shows calories and macros for the day next to the daily goal, in one place with workouts and progress.

**Target users.** Students and beginners in fitness who want a simple tool without a paid subscription. The interface language is Russian.

Final project for SFT6311 Front-end Development, 3rd year, semester 1.

| | |
|---|---|
| Live demo | TODO: add the Netlify or Vercel link |
| Repository | TODO: add the GitHub link |
| Demo account | `demo@fittrack.kz` / `123456` (test data, stored only in the browser) |

## Screenshots

| Home | Catalogue |
|---|---|
| ![Home page](docs/screenshots/home.jpg) | ![Food catalogue with filters](docs/screenshots/catalogue.jpg) |

| Food details | Diary |
|---|---|
| ![Food details page](docs/screenshots/details.jpg) | ![Food diary with daily totals](docs/screenshots/diary.jpg) |

| Dark theme | Phone, 360 px |
|---|---|
| ![Dark theme](docs/screenshots/dark-theme.jpg) | <img src="docs/screenshots/mobile-360.jpg" alt="Catalogue on a 360 px screen" width="240"> |

## Setup

You need Node.js 22 (22.22.2 or newer) or 24 (24.15 or newer).

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in the browser. `npm start` does the same and opens the browser itself.

| Command | What it does |
|---|---|
| `npm run dev` | runs the app in development mode |
| `npm test` | runs all tests once |
| `npm run lint` | checks the code with ESLint |
| `npm run build` | builds the app into `dist/` |
| `npm run preview` | serves the built app locally |

## Routes

| Route | Page | Access |
|---|---|---|
| `/` | Home: best foods, reviews | all |
| `/foods` | Food catalogue: search, category, sorting, pages | all |
| `/foods/:id` | Food details | all |
| `/favorites` | Favourite foods | all |
| `/diary` | Food diary: portions, daily totals | all |
| `/workouts` | Workouts with a category filter | all |
| `/workouts/:id` | Workout details and rest timer | all |
| `/community`, `/community/:id` | Users from a public API | all |
| `/about` | About the project | all |
| `/login`, `/register` | Sign in, registration | all |
| `/planner` | Weekly workout plan | signed in |
| `/progress` | Weight journal with a chart | signed in |
| `/profile`, `/profile/history`, `/profile/goals`, `/profile/settings` | Profile (nested routes) | signed in |
| `*` | 404 page | all |

## Project structure

```
src/
  components/   common, layout, product, cart, forms, workout, patterns, community
  pages/        one file per page
  routes/       AppRoutes (lazy loading), ProtectedRoute
  context/      Theme, Auth, Favorites, Diary (+ diaryReducer)
  hooks/        useFetch, useForm, useLocalStorage, useDebounce, usePageTitle
  services/     api, auth, storage, progress
  utils/        meals, validators, helpers, shapes
  tests/        unit, component and interaction tests
```

## Where each topic is implemented

| Topic | Where to look |
|---|---|
| Components and props | `components/common/`, for example `Card`, `Button`, `Badge`, `Modal`, `Container` |
| useState: search, filter, sorting, tabs, modal | `FoodsPage`, `CommunityPage`, `Tabs`, `DiaryPage` |
| useEffect: loading, cleanup, localStorage, page title | `useFetch`, `useDebounce`, `RestTimer`, `useLocalStorage`, `usePageTitle` |
| Context API with custom hooks | `useTheme`, `useAuth`, `useFavorites`, `useDiary` in `context/` |
| React Router | `routes/AppRoutes.jsx`, `ProtectedRoute`, `FoodDetailsPage` (useParams), `FoodsPage` (useSearchParams) |
| Controlled form with validation and reset | `useForm`, `RegisterForm`, `LoginForm` |
| useMemo, useCallback, React.memo | `FoodsPage`, `DiaryContext`, `MealCard` |
| Lazy loading | `routes/AppRoutes.jsx` |
| Compound components | `patterns/Tabs`, `patterns/Accordion` |

Author: Ryskulbek Amirzhan (IT2-2416SE).

## Data and APIs

- [JSONPlaceholder](https://jsonplaceholder.typicode.com): public test REST API. Users on the Community pages.
- `public/api/meals.json`: our own static JSON with foods. The app requests it with `fetch`, so it has the same loading and error states.
- `localStorage`: diary, favourites, theme, goals, plan, weight records, accounts. Sign-in is a learning mock without a real server.

## Tests

`npm test` runs 104 tests with Vitest and React Testing Library.

- Unit: `utils`, `diaryReducer`, `useFetch`
- Component: buttons, inputs, cards, tabs, accordion, modal
- User interaction: typing in forms, search, category filter, sorting, favourites, routing, sign-in

## Deployment

`public/_redirects` (Netlify) and `vercel.json` (Vercel) send every address to `index.html`, so a page like `/foods/2` works after a refresh. Build command: `npm run build`. Output folder: `dist`.

## Libraries and acknowledgements

- React 19, React DOM, React Router 7, PropTypes
- Vite, Vitest, React Testing Library, jsdom, ESLint
- Food and workout photos: TODO: add the source of the photos
- AI assistance: Claude (Anthropic) helped with writing and reviewing code, accessibility fixes, tests and documentation. The author reviewed the code and can explain it.
