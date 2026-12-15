
import React, { useState , useMemo} from "react";
import "./BollywoodMovies.css";
import bollywoodMoviesDB from "../Data/BollywoodMoviesDB";
import { Heart } from "lucide-react";

function BollywoodMovies() {
    // State for loading indicator
    const [loading, setLoading] = useState(false);

    // State for Genre Filter
    const [selectedGenre, setSelectedGenre] = useState("All");

    // State for movies
    const [movies, setMovies] = useState(bollywoodMoviesDB);

    // State for search
    const [searchTerm, setSearchTerm] = useState("");

    // State for sorting
    const [sortBy, setSortBy] = useState("title");

    // Get movie category based on rating
    const getMovieCategory = (rating) => {
        if (rating >= 9.0) return "blockbuster";
        if (rating >= 8.5) return "superhit";
        if (rating >= 7.5) return "hit";
        return "average";
    };
  
  function handleFavorite(id) {
    console.log(id);
    setMovies(prevMovies =>
        prevMovies.map(movie =>
            movie.id === id
                ? { ...movie, favorite: !movie.favorite }
                : movie
        )
    );
    
  }

  const favoriteMovies = movies.filter(
    movie => movie.favorite
);
   
const sortedandfilteredmovies = useMemo(() => {

    // 1. Filter movies based on search and genre
    const filteredMovies = movies.filter((movie) => {

        const searchLower = searchTerm.toLowerCase();

        const matchesSearch =
            movie.title.toLowerCase().includes(searchLower) ||
            movie.genre.toLowerCase().includes(searchLower) ||
            movie.director.toLowerCase().includes(searchLower) ||
            movie.cast.some((actor) =>
                actor.toLowerCase().includes(searchLower)
            ) ||
            movie.year.toString().includes(searchLower);

        const matchesGenre =
            selectedGenre === "All" || movie.genre === selectedGenre;

        return matchesSearch && matchesGenre;
    });

    // 2. Sort the filtered movies
    return filteredMovies.sort((a, b) => {
        switch (sortBy) {
            case "rating":
                return b.rating - a.rating;

            case "year":
                return b.year - a.year;

            case "genre":
                return a.genre.localeCompare(b.genre);

            case "title":
            default:
                return a.title.localeCompare(b.title);
        }
    });

}, [movies, searchTerm, selectedGenre, sortBy]);


    // Get unique genres
    const genres = [
        "All",
        ...new Set(movies.map((movie) => movie.genre))
    ];
    const [activeView, setActiveView] = useState("home");
    const displayedMovies =
    activeView === "favorites"
        ? favoriteMovies
        : sortedandfilteredmovies;

    return (
        <div className="Bollywood-movies">
                    
           

            {loading ? (
                <div className="loading-spinner">
                    <p>Loading Bollywood Movies...</p>
                </div>
            ) : (
                <div className="movies-content">
                    {/* First row: Search + Navigation */}
           <div className="top-toolbar">

    <div className="search-container">
        <input
            type="text"
            placeholder="Search Bollywood movies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
        />

        {searchTerm && (
            <p className="search-results">
                Found {displayedMovies.length} Movies
            </p>
        )}
    </div>

    {(searchTerm || selectedGenre !== "All") && (
        <button
            className="clear-filters"
            onClick={() => {
                setSearchTerm("");
                setSelectedGenre("All");
            }}
        >
            Clear All
        </button>
    )}

    <div className="navigation">
        <button onClick={() => setActiveView("home")}>
            Home
        </button>

        <button onClick={() => setActiveView("favorites")}>
            ❤️ Favorites ({favoriteMovies.length})
        </button>
    </div>

</div>
                        {/* Second row: Genre + Sort */}
<div className="filter-sort-row">
                    {/* Genre Filter */}
                    <div className="filter-container">
                        <p>Filter By Genre:</p>

                        <div className="genre-buttons">
                            {genres.map((genre) => (
                                <button
                                    key={genre}
                                    className={`genre-button ${
                                        selectedGenre === genre
                                            ? "active"
                                            : ""
                                    }`}
                                    onClick={() =>
                                        setSelectedGenre(genre)
                                    }
                                >
                                    {genre}
                                </button>
                            ))}
                        </div>
                    </div>

                     {/* sort section */}
                    <div className="sort-section">
                        <label htmlFor="sort-select">Sort by:</label>
                        <select id="sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                            <option value="title">Title (A-Z)</option>
                            <option value="rating">Rating (High-Low)</option>
                            <option value="year">Year (Newest First)</option>
                            <option value="genre">Genre (A-Z)</option>
                        </select>
                    </div>
                   
                  
 </div>
                       <h1> {activeView === "home"
        ? "All Bollywood Movies"
        : "My Favorite Movies ❤️"}</h1>

                    {/* Movies Section */}
                    {displayedMovies.length > 0 ? (
                        <div className="movies-grid">
                            {displayedMovies.map((movie) => (
                                <div
                                    className={`movie-card ${getMovieCategory(
                                        movie.rating
                                    )}`}
                                    key={movie.id}
                                >
                                   
                                                            <div className="movie-image-container">
                                <img
                                    src={movie.image}
                                    alt={movie.title}
                                    className="movie-image"
                                />

                                    <button
                                        className="favorite-btn"
                                        onClick={() => handleFavorite(movie.id)}
                                        type="button"
                                    >
                                        <Heart
                                            size={24}
                                            fill={movie.favorite ? "red" : "none"}
                                            color={movie.favorite ? "red" : "white"}
                                        />
                                    </button>
                                </div>

                                    <p className="movie-year">
                                        {movie.year}
                                    </p>

                                    <p className="movie-genre">
                                        {movie.genre}
                                    </p>

                                    <p className="movie-director">
                                        Director: {movie.director}
                                    </p>

                                    <p
                                        className={`movie-rating ${getMovieCategory(
                                            movie.rating
                                        )}`}
                                    >
                                        {movie.rating}/10
                                    </p>

                                    <p className="movie-cast">
                                        {movie.cast.join(", ")}
                                    </p>
                                    
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            {activeView === "favorites" ? (

            <h3>No Favorite Movies Yet!</h3>

        ) : searchTerm || selectedGenre !== "All" ? (

            <>
                <h3>No Bollywood Movies Found!</h3>
                <p>Try changing your search or genre filter.</p>
            </>

        ) : (

            <h3>No Bollywood Movies Available!</h3>

        )}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default BollywoodMovies;
