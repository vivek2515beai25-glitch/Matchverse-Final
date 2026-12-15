# MatchVerse — Evaluation Edition

A React + Vite dating/matchmaking frontend demo prepared around the Front End Engineering-II evaluation areas.

## Run locally
1. Install Node.js (18+ recommended).
2. Open this `mvwork` folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Verify a production build with `npm run build`.

## Scripts
- `npm run dev` — local development server.
- `npm run build` — production build.
- `npm run preview` — preview the production build.
- `npm test` — run Node's built-in automated tests for matching and validation utilities.
- `npm run check` — run tests followed by the production build.

## Key architecture
- `src/App.jsx`: lazy-loaded route definitions.
- `src/context/AuthContext.jsx`: demo authentication context.
- `src/context/LanguageContext.jsx`: language preference and translation dictionary.
- `src/store/matchesSlice.js`: Redux Toolkit likes, passes, blocks and reports.
- `src/services/profileService.js`: asynchronous REST fetch integration.
- `src/utils/matching.js`: explainable weighted compatibility calculation.
- `src/pages/Dashboard.jsx`: browser-local demo activity summary.
- `tests/core.test.js`: automated tests for matching and validation utilities.

## API integration
Discover requests sample profile data from DummyJSON (`https://dummyjson.com/users`). The UI reports loading, success and error states. If the public service is unavailable, the app continues to display bundled sample profiles. The remote data is demonstration data, not a real MatchVerse user directory.

## Demo limitations — explain these honestly in the viva
- Authentication and profile data are stored in the browser; this is not secure production authentication or a server-backed account system.
- Likes, passes, blocks and reports are local demo state. There is no true two-account mutual-match server workflow.
- Messages are demonstration conversations, not real-time messaging.
- Plans and QR checkout are simulated; no money is collected.
- Help responses are rule-based; the displayed phone contact must be configured to a real support line before public launch.
- Compatibility weights are illustrative product logic, not scientifically validated relationship predictions.
- Dashboard summaries bundled/local demo data, not real platform analytics.

## GitHub and deployment checklist
- Push genuine incremental work with meaningful commit messages; do not fabricate historical commits.
- Add screenshots, setup instructions, team contribution details and known limitations to the repository README.
- Hosting build command: `npm run build`; output directory: `dist`.
- Test desktop/mobile layouts and refresh on nested routes after deployment.

## Evaluation preparation
Be ready to explain React components/props/hooks, Context API, Redux Toolkit, protected routes, controlled forms, async/await, API loading/error states, matching logic, validation and tests. Understand and personally verify every part you submit.
