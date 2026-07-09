# E-Farm Nexus Frontend

E-Farm Nexus is a React + Vite frontend for an agricultural marketplace and authentication workflow. It provides modern login and registration screens, JWT-based session handling, protected routing, and a professional produce dashboard with Kenya shilling pricing and add-to-cart interactions.

## Features

- Modern E-Farm login and registration UI
- Password visibility toggles
- Registration redirects users to login after account creation
- JWT access/refresh token storage with automatic refresh retry
- Protected routes using `ProtectedRoute`
- Post-login landing dashboard at `/landing`
- Agricultural product marketplace with Unsplash imagery
- Product prices displayed in Kenya shillings (`KSh`)
- Local cart counter for add-to-cart actions
- Responsive layout for desktop, tablet, and mobile

## Tech Stack

- React 19
- Vite 8
- React Router
- Axios
- Oxlint

## Getting Started

Install dependencies:

```bash
npm install
```

Create your local environment file:

```bash
cp .env.example .env
```

Update `.env` if your backend API runs somewhere else:

```bash
VITE_API_URL=http://127.0.0.1:8000/api
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run linting:

```bash
npm run lint
```

## Backend API Expectations

The frontend expects a backend API with these endpoints:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/auth/register/` | Create a new account |
| `POST` | `/auth/login/` | Login and return access/refresh tokens |
| `POST` | `/auth/refresh/` | Refresh the access token |
| `GET` | `/auth/me/` | Return the authenticated user |
| `GET` | `/ping/` | Protected test endpoint used by the dashboard |

The configured base URL comes from `VITE_API_URL`, so `/auth/login/` resolves to:

```text
http://127.0.0.1:8000/api/auth/login/
```

## Routes

| Route | Access | Description |
| --- | --- | --- |
| `/login` | Public | User sign-in page |
| `/register` | Public | Account creation page |
| `/` | Protected redirect | Redirects to `/landing` |
| `/landing` | Protected | E-Farm marketplace dashboard |
| `/dashboard` | Protected | Token/ping test dashboard |

## Auth Flow

1. A new user creates an account on `/register`.
2. After successful registration, the user is redirected to `/login`.
3. Login stores the access and refresh tokens in `localStorage`.
4. The app fetches `/auth/me/` to restore the current user.
5. Successful login redirects to `/landing`.
6. If an authenticated request returns `401`, the Axios client tries to refresh the token once and replay the original request.

## Project Structure

```text
src/
  api/
    client.js              Axios client and token storage
  components/
    ProtectedRoute.jsx     Auth-gated route wrapper
  context/
    AuthContext.jsx        Auth state and login/register/logout actions
  pages/
    Login.jsx              Login page
    Register.jsx           Sign-up page
    Landing.jsx            Marketplace dashboard
    Dashboard.jsx          Protected API ping demo
  App.jsx                  Route definitions
  main.jsx                 React entry point
  index.css                Global styles
```

## Notes

- Product data on the landing page is currently static frontend data.
- Cart behavior is local UI state only; it does not persist after refresh.
- Unsplash images are loaded remotely, so the dashboard needs internet access for product photos to appear.
