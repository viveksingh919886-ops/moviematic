# Movie Recommendation System (BCA Minor Project)

## About
A beginner-friendly movie recommendation website made with HTML, CSS and JavaScript.
It uses a small built-in movie dataset and recommends other movies from the same genre.

## Features
- Search movies by title
- Filter by genre
- Filter by minimum rating
- Sort by rating, year or title
- Select a movie to see similar movies
- Save and remove movies from a watchlist
- Watchlist is saved in browser LocalStorage

## How to run
1. Extract the ZIP file.
2. Open the extracted `Movie_Recommendation_System` folder.
3. Double-click `index.html`.
4. The website opens in your browser. No installation or internet connection is required.

## Project files
- `index.html` — page structure
- `style.css` — design and responsive layout
- `script.js` — movie dataset, filters, recommendations and watchlist

## How recommendations work
This project uses a simple content-based approach. When a user selects a movie, JavaScript finds other movies with the same genre and displays up to four of them, sorted by rating. This is a basic educational recommendation method, not a machine-learning model.

## How to add a movie
Open `script.js` and add another object inside the `movies` array. Give it a unique `id`, title, genre, year, rating, emoji and description.

Example:
{ id: 21, title: "Example Movie", genre: "Action", year: 2024, rating: 7.8, emoji: "🎥", description: "A short movie description." }

Note: This project is intended as a simple college learning project. Review the code and understand the main functions before your practical demonstration or viva.

---

## Deploy to Vercel

This is a static site (no build step). The site files live in `public/`, and `vercel.json` points Vercel at that folder.

### Option A: GitHub + Vercel dashboard (recommended)
1. Create a new GitHub repository and push this folder:
   ```
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/movie-recommendation-system.git
   git push -u origin main
   ```
2. Go to https://vercel.com/new and import the repository.
3. Framework Preset: **Other**. Leave Build Command empty. Output Directory is read from `vercel.json` (`public`).
4. Click **Deploy**.

### Option B: Vercel CLI
```
npm i -g vercel
vercel        # preview deployment
vercel --prod # production deployment
```

### Run locally
Open `public/index.html` in a browser, or run `npx serve public`.
