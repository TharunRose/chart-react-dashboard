# React Chart Dashboard Assignment

A small React dashboard app built with Vite, React Router and Tailwind CSS. Charts use Chart.js (via react-chartjs-2).

## Features

- Login (mock credentials: admin@test.com / password123)
- Protected dashboard route
- Bar + Line charts showing population & gold rate sample data for years 2020–2025
- Refresh button + optional auto-refresh every 5s
- Tailwind for simple, clean UI

## Run locally

1. Copy the files into a new folder (see file tree in this document).
2. Run:

   npm install
   npm run dev

3. Open the app at the displayed Vite URL (usually http://localhost:5173)

## Notable decisions

- No backend: auth is mocked using hardcoded credentials and a `mock_token` in localStorage.
- Chart data randomized for demonstration; refresh button and toggle allow dynamic updates.
- Project kept intentionally simple to focus on functionality and clarity.
