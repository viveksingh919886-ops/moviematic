// Movie data for the project. You can add more movies to this array.
const movies = [
  { id: 1, title: "Inception", genre: "Sci-Fi", year: 2010, rating: 8.8, emoji: "🌀", description: "A skilled thief enters people's dreams to steal secrets." },
  { id: 2, title: "Interstellar", genre: "Sci-Fi", year: 2014, rating: 8.7, emoji: "🚀", description: "A team travels through space to find a new home for humanity." },
  { id: 3, title: "The Dark Knight", genre: "Action", year: 2008, rating: 9.0, emoji: "🦇", description: "Batman faces a dangerous criminal who brings chaos to Gotham." },
  { id: 4, title: "3 Idiots", genre: "Comedy", year: 2009, rating: 8.4, emoji: "🎓", description: "Three friends learn important lessons about life and education." },
  { id: 5, title: "Dangal", genre: "Drama", year: 2016, rating: 8.3, emoji: "🤼", description: "A former wrestler trains his daughters to become champions." },
  { id: 6, title: "Drishyam", genre: "Thriller", year: 2015, rating: 8.2, emoji: "🕵️", description: "A father goes to great lengths to protect his family." },
  { id: 7, title: "The Conjuring", genre: "Horror", year: 2013, rating: 7.5, emoji: "👻", description: "Paranormal investigators help a family in a haunted house." },
  { id: 8, title: "Zindagi Na Milegi Dobara", genre: "Drama", year: 2011, rating: 8.2, emoji: "🌊", description: "Three friends take a road trip that changes their lives." },
  { id: 9, title: "Avengers: Endgame", genre: "Action", year: 2019, rating: 8.4, emoji: "🦸", description: "Heroes unite for one final attempt to restore the universe." },
  { id: 10, title: "Coco", genre: "Animation", year: 2017, rating: 8.4, emoji: "🎸", description: "A young musician discovers his family's story in the Land of the Dead." },
  { id: 11, title: "Toy Story", genre: "Animation", year: 1995, rating: 8.3, emoji: "🧸", description: "A group of toys come to life when humans are not around." },
  { id: 12, title: "The Hangover", genre: "Comedy", year: 2009, rating: 7.7, emoji: "🍕", description: "Friends try to remember what happened during a wild night." },
  { id: 13, title: "Get Out", genre: "Horror", year: 2017, rating: 7.8, emoji: "🔦", description: "A weekend visit turns into a disturbing mystery." },
  { id: 14, title: "Shutter Island", genre: "Thriller", year: 2010, rating: 8.2, emoji: "🏝️", description: "A detective investigates a disappearance at a remote hospital." },
  { id: 15, title: "The Martian", genre: "Sci-Fi", year: 2015, rating: 8.0, emoji: "🪐", description: "An astronaut tries to survive alone on Mars." },
  { id: 16, title: "Jumanji: Welcome to the Jungle", genre: "Adventure", year: 2017, rating: 6.9, emoji: "🌴", description: "Four students get pulled into a mysterious video game." },
  { id: 17, title: "Spider-Man: No Way Home", genre: "Action", year: 2021, rating: 8.2, emoji: "🕷️", description: "Spider-Man faces unexpected visitors from other worlds." },
  { id: 18, title: "Finding Nemo", genre: "Animation", year: 2003, rating: 8.2, emoji: "🐠", description: "A clownfish crosses the ocean to find his missing son." },
  { id: 19, title: "Queen", genre: "Comedy", year: 2013, rating: 8.1, emoji: "👑", description: "A young woman takes a solo trip and discovers her confidence." },
  { id: 20, title: "A Quiet Place", genre: "Horror", year: 2018, rating: 7.5, emoji: "🤫", description: "A family must stay silent to survive mysterious creatures." }
];

const movieGrid = document.getElementById("movieGrid");
const searchInput = document.getElementById("searchInput");
const genreFilter = document.getElementById("genreFilter");
const ratingFilter = document.getElementById("ratingFilter");
const sortFilter = document.getElementById("sortFilter");
const movieCount = document.getElementById("movieCount");
const emptyMessage = document.getElementById("emptyMessage");
const recommendationSection = document.getElementById("recommendations");
const recommendationGrid = document.getElementById("recommendationGrid");
const selectedMovieText = document.getElementById("selectedMovieText");
const watchlistGrid = document.getElementById("watchlistGrid");
const watchlistCount = document.getElementById("watchlistCount");
const watchlistEmpty = document.getElementById("watchlistEmpty");

// Load saved watchlist from the browser.
let watchlist = JSON.parse(localStorage.getItem("movieWatchlist")) || [];

// Fill the genre dropdown using genres in the movie data.
function loadGenres() {
  const genres = [...new Set(movies.map(movie => movie.genre))].sort();
  genres.forEach(genre => {
    const option = document.createElement("option");
    option.value = genre;
    option.textContent = genre;
    genreFilter.appendChild(option);
  });
}

// Create the HTML card for one movie.
function createMovieCard(movie, showRemoveButton = false) {
  const isSaved = watchlist.includes(movie.id);
  return `
    <article class="movie-card">
      <div class="poster"><span>${movie.emoji}</span></div>
      <div class="movie-info">
        <h3>${movie.title}</h3>
        <p class="movie-meta">${movie.genre} · ${movie.year}</p>
        <p class="rating">★ ${movie.rating.toFixed(1)} / 10</p>
        <p class="description">${movie.description}</p>
        <div class="card-actions">
          <button class="action-button" onclick="showRecommendations(${movie.id})">Select Movie</button>
          ${showRemoveButton
            ? `<button class="action-button secondary" onclick="removeFromWatchlist(${movie.id})">Remove</button>`
            : `<button class="action-button secondary" onclick="toggleWatchlist(${movie.id})">${isSaved ? "✓ Saved" : "+ Watchlist"}</button>`}
        </div>
      </div>
    </article>
  `;
}

// Apply search, genre, rating and sorting filters.
function displayMovies() {
  const searchText = searchInput.value.toLowerCase().trim();
  const selectedGenre = genreFilter.value;
  const minimumRating = Number(ratingFilter.value);
  let filteredMovies = movies.filter(movie => {
    const matchesName = movie.title.toLowerCase().includes(searchText);
    const matchesGenre = selectedGenre === "All" || movie.genre === selectedGenre;
    const matchesRating = movie.rating >= minimumRating;
    return matchesName && matchesGenre && matchesRating;
  });

  if (sortFilter.value === "rating") filteredMovies.sort((a, b) => b.rating - a.rating);
  if (sortFilter.value === "year") filteredMovies.sort((a, b) => b.year - a.year);
  if (sortFilter.value === "title") filteredMovies.sort((a, b) => a.title.localeCompare(b.title));

  movieGrid.innerHTML = filteredMovies.map(movie => createMovieCard(movie)).join("");
  movieCount.textContent = `${filteredMovies.length} movies`;
  emptyMessage.classList.toggle("hidden", filteredMovies.length !== 0);
}

// Recommend movies that share the selected movie's genre.
// If there are no other movies in that genre, show the highest-rated alternatives.
function showRecommendations(movieId) {
  const selectedMovie = movies.find(movie => movie.id === movieId);
  let suggestions = movies.filter(movie =>
    movie.genre === selectedMovie.genre && movie.id !== selectedMovie.id
  );

  if (suggestions.length === 0) {
    suggestions = movies.filter(movie => movie.id !== selectedMovie.id)
      .sort((a, b) => b.rating - a.rating).slice(0, 4);
  } else {
    suggestions.sort((a, b) => b.rating - a.rating);
    suggestions = suggestions.slice(0, 4);
  }

  selectedMovieText.textContent = `${selectedMovie.title} (${selectedMovie.genre})`;
  recommendationGrid.innerHTML = suggestions.map(movie => createMovieCard(movie)).join("");
  recommendationSection.classList.remove("hidden");
  recommendationSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

// Add or remove a movie from the saved watchlist.
function toggleWatchlist(movieId) {
  if (watchlist.includes(movieId)) {
    watchlist = watchlist.filter(id => id !== movieId);
  } else {
    watchlist.push(movieId);
  }
  saveWatchlist();
  displayMovies();
  displayWatchlist();
}

function removeFromWatchlist(movieId) {
  watchlist = watchlist.filter(id => id !== movieId);
  saveWatchlist();
  displayMovies();
  displayWatchlist();
}

function saveWatchlist() {
  localStorage.setItem("movieWatchlist", JSON.stringify(watchlist));
}

function displayWatchlist() {
  const savedMovies = movies.filter(movie => watchlist.includes(movie.id));
  watchlistGrid.innerHTML = savedMovies.map(movie => createMovieCard(movie, true)).join("");
  watchlistCount.textContent = `${savedMovies.length} saved`;
  watchlistEmpty.classList.toggle("hidden", savedMovies.length !== 0);
}

searchInput.addEventListener("input", displayMovies);
genreFilter.addEventListener("change", displayMovies);
ratingFilter.addEventListener("change", displayMovies);
sortFilter.addEventListener("change", displayMovies);

// Start the application.
loadGenres();
displayMovies();
displayWatchlist();
