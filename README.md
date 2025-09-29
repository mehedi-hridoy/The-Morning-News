# The Morning News

Live demo: https://mon-khule-bolo.web.app/

The Morning News is a modern, mobile‑responsive news portal built with React, Tailwind CSS, Daisy Ui and Firebase Authentication. It fetches real articles from the some Open API and presents them with a clean, accessible UI, including category filtering, a dynamic marquee, and protected news detail pages.

© All rights reserved by Mehedi Hasan Hridoy

## Highlights

- Vite + React 19 app with React Router 7
- Tailwind CSS v4 + DaisyUI components
- Firebase Authentication (Email/Password + Google)
- Dynamic data loading with router loaders
- Pixel-perfect NewsCard design and details page
- Responsive layout with collapsible mobile navigation
- Dynamic “Latest” marquee titles per category
- Accessible social links and clean typography

## Tech Stack

- Frontend: React 19, React Router 7, Vite
- Styling: Tailwind CSS 4, DaisyUI 5
- Auth: Firebase Auth (Email/Password, Google)
- Utilities: moment, react-fast-marquee, react-icons

## Project Structure

```
src/
  assets/                # images and icons
  components/
    Footer.jsx           # global footer with credit line
    Header.jsx           # logo + tagline + date
    LatestNews.jsx       # dynamic marquee from API
    Navbar.jsx           # responsive top navigation
    NewsCard.jsx         # reusable article card
    SocialLogin.jsx      # Google login button
    layout-component/
      LeftNavbar.jsx     # categories list (API)
      RightNavbar.jsx    # social login + social links
  firebase/
    firebase.config.js   # Firebase web config
  layouts/
    HomeLayouts.jsx      # main site shell with sidebars
    AuthLayout.jsx       # auth shell
  pages/
    CategoryNews.jsx     # category feed (loader)
    NewsDetails.jsx      # protected article details
    Login.jsx            # email login + Google login
    Register.jsx         # email register + Google sign-up
    About.jsx            # static page
    Career.jsx           # static page
  provider/
    AuthContext.js       # React context
    AuthProvider.jsx     # auth state + methods
  routes/
    router.jsx           # createBrowserRouter config
    PrivateRoute.jsx     # guard for protected routes
```

## Features

- Dynamic categories and news: fetches categories and news items from the Programming Hero Open API.
- Category routing and loaders: `/category/:id` loads the feed via a route loader.
- News details: `/news/:id` is protected and loads the full content via a loader.
- Auth
  - Email/Password register and login
  - Google Sign‑In (popup first, fallback to redirect if popup blocked)
  - Global auth state via `AuthContext` + `onAuthStateChanged`
- UI/UX
  - Responsive grid: sidebars hide on small screens; content becomes full‑width
  - Navbar hamburger on mobile
  - Latest marquee shows titles dynamically for current category
  - Footer with annual copyright and author credit

## Routing Overview

- `/` → redirects to `/category/01`
- `/category/:id` → CategoryNews (loader fetches category news)
- `/news/:id` → PrivateRoute(NewsDetails) (loader fetches news details)
- `/auth/login` → Login page
- `/auth/registration` → Register page
- `/career` and `/about` → static pages

## API Endpoints

- Categories: `https://openapi.programming-hero.com/api/news/categories`
- Category feed: `https://openapi.programming-hero.com/api/news/category/:id`
- News details: `https://openapi.programming-hero.com/api/news/:id`

These are integrated via React Router loaders for Category and Details routes.

## Authentication

Auth is centralized in `provider/AuthProvider.jsx` and exposed via `AuthContext`:

- `createNewUser(email, password)`
- `userLogin(email, password)`
- `googleSignIn()`
- `logOut()`
- `updateUserProfile(updatedData)`
- `user`, `loading`

Google Sign‑In flow:

- Uses `GoogleAuthProvider` with `signInWithPopup(auth, provider)`
- Falls back to `signInWithRedirect` when popups are blocked (mobile/Safari)
- `getRedirectResult` is called once on load to finish redirect flows
- `auth.useDeviceLanguage()` is set so Google consent UI matches device language


## Responsive Design Notes

- Home layout switches from 12‑column with sidebars (desktop) to single‑column (mobile)
- Navbar collapses to a hamburger menu; links stack on mobile
- Right sidebar buttons use full‑width, stacked layout for tap targets
- NewsCard images and text scale appropriately; details page image is full‑width

## Development

Prerequisites: Node.js 18+ recommended.

Install and run dev server:

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build locally:

```bash
npm run preview
```

## Deployment (Firebase Hosting)

1) Install Firebase CLI and login

```bash
npm install -g firebase-tools
firebase login
```

2) Initialize hosting (once)

```bash
firebase init hosting
# Use build output directory: dist
```

3) Build and deploy

```bash
npm run build
firebase deploy
```

Note:  Ensure your Firebase project’s Auth → Authorized domains includes your hosting domain.

## Troubleshooting

- Google sign‑in redirect or popup blocked
  - Ensure Google provider is enabled in Firebase Console
  - Add your host under Authorized domains
  - Popup blocked? The app falls back to redirect automatically
- API rate limits or empty responses
  - Public API may throttle; fallback UI shows a friendly message in marquee
- Big JS bundle warning on build
  - Consider code‑splitting with dynamic import if needed

## Credits

Developed by Mehedi Hasan Hridoy.

