# React Portfolio — CLAUDE.md

## Project Overview
Personal portfolio website built with Vite + React. Deployed to GitHub Pages.

## Tech Stack
- **Bundler**: Vite
- **UI**: React (JSX, functional components only)
- **Routing**: React Router v6 — use `HashRouter` (GitHub Pages has no server-side routing)
- **Styling**: CSS Modules per component + global CSS variables for theming
- **Dark mode**: CSS custom properties on `<html data-theme="dark">`, toggled via `useDarkMode` hook
- **Deploy**: `gh-pages` package → `npm run deploy`

## Commands
```bash
npm install          # install dependencies
npm run dev          # start dev server (localhost:5173)
npm run build        # production build → dist/
npm run preview      # preview production build locally
npm run deploy       # build + push to gh-pages branch
```

## Project Structure
```
src/
  assets/            # images, fonts, icons
  components/        # reusable UI pieces (Navbar, Footer, ThemeToggle…)
  hooks/             # custom hooks (useDarkMode.js)
  pages/             # route-level components (Home, About, Projects, Contact)
  styles/            # global.css, variables.css
  App.jsx
  main.jsx
```

## Routing
Use `HashRouter` — GitHub Pages does not support HTML5 history mode.

```jsx
// main.jsx
import { HashRouter } from 'react-router-dom';
<HashRouter>
  <App />
</HashRouter>
```

## Dark Mode
Managed via a `useDarkMode` custom hook. Theme is stored in `localStorage` and applied as a `data-theme` attribute on `<html>`.

```js
// src/hooks/useDarkMode.js
export function useDarkMode() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('theme') ?? 'light'
  );
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);
  const toggle = () => setTheme(t => (t === 'light' ? 'dark' : 'light'));
  return { theme, toggle };
}
```

CSS variables in `styles/variables.css`:
```css
:root {
  --bg: #ffffff;
  --text: #111111;
  --accent: #0070f3;
}
[data-theme='dark'] {
  --bg: #0d0d0d;
  --text: #f0f0f0;
  --accent: #3b9eff;
}
```

## Styling Conventions
- **CSS Modules** per component: `ComponentName.module.css`
- **Mobile-first** media queries — base styles target mobile, `@media (min-width: 768px)` for desktop
- No inline styles except truly dynamic values
- Breakpoints: 480px (sm), 768px (md), 1024px (lg)

## GitHub Pages Deployment
1. Set `base` in `vite.config.js` to match the GitHub repo name:
   ```js
   export default defineConfig({
     base: '/YOUR_REPO_NAME/',
   });
   ```
2. Add deploy scripts to `package.json`:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Run `npm run deploy` — pushes `dist/` to the `gh-pages` branch.

## Code Conventions
- Functional components only — no class components
- Named exports for components (`export function Navbar()`); default export only in page files
- Props destructured in the function signature
- No `console.log` left in committed code
- Keep components under ~150 lines; extract sub-components when larger
