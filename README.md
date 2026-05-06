# FreeAPI YouTube Videos Listing UI

A React + Vite interface that lists YouTube-style videos from the FreeAPI public videos endpoint.

## Features

- Fetches videos from the FreeAPI YouTube videos API
- Displays video thumbnails, titles, channel names, views, publish age, and duration
- Responsive video grid for desktop, tablet, and mobile screens
- Infinite scroll pagination with loading skeletons
- Error message when the API request fails
- Scroll position reset on first load so the list starts from the first video
- Light and dark mode styling through CSS variables

## API

This app uses:

```txt
https://api.freeapi.app/api/v1/public/youtube/videos
```

The UI requests videos with pagination:

```txt
?page=1&limit=10
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Run lint checks:

```bash
npm run lint
```

Preview the production build:

```bash
npm run preview
```

## Tech Stack

- React
- Vite
- CSS
- FreeAPI
