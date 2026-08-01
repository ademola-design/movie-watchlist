import Movie from "./Movie.js";
import FilterMovie from "./FilterMovie.js";
import AddMovie from "./AddMovie.js";

function MovieList({ movieList, setMovieList, openForm, setOpenForm, movieName, setMovieName, movieGenre, setMovieGenre, handleWatched, handleFavorite, handleWatchList, activeGenre, setActiveGenre }) {
  

  const filteredMovie = movieList.filter((movie) => {
    const nameQuery = movieName.trim().toLowerCase();
    const filterName = !nameQuery || (movie.title && movie.title.toLowerCase().includes(nameQuery));

    const filterGenre = !movieGenre || movie.genre.toLowerCase().includes(movieGenre.toLowerCase());

    return filterName && filterGenre;
  });

  return (
    <div className="movie">
      <FilterMovie
        openForm={openForm}
        setOpenForm={setOpenForm}
        movieName={movieName}
        setMovieName={setMovieName}
        movieGenre={movieGenre}
        setMovieGenre={setMovieGenre}
        activeGenre={activeGenre} setActiveGenre={setActiveGenre}
      />

      {openForm && (
        <AddMovie
          movieList={movieList}
          openForm={openForm}
          setOpenForm={setOpenForm}
          setMovieList={setMovieList}
        />
      )}

      <div className="movie-list">
        {filteredMovie.map((movie, index) => (
          <Movie handleFavorite={handleFavorite} handleWatchList={handleWatchList} handleWatched={handleWatched} movie={movie} key={index} />
        ))}
      </div>
    </div>
  );
}

export default MovieList;
