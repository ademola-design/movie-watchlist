import Header from "./Header";
import SideBar from "./SideBar";
import MovieList from "./MovieList";
import { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";

function App() {
  const [movieList, setMovieList] = useState([]);
  const [openForm, setOpenForm] = useState(false);
  const [movieName, setMovieName] = useState("");
  const [movieGenre, setMovieGenre] = useState("");
  const [activeGenre, setActiveGenre] = useState("");

  useEffect(() => {
    async function fetchMovies() {
      const { data, error } = await supabase
        .from("movies")
        .select("*")
        .order("created_at");
      if (error) {
        console.error(error);
        return;
      }
      setMovieList(data);
    }
    fetchMovies();
  }, []);

  async function handleWatched(id) {
    const movie = movieList.find((m) => m.id === id);
    const { error } = await supabase
      .from("movies")
      .update({ watched: !movie.watched })
      .eq("id", id);
    if (error) {
      console.error(error);
      return;
    }
    setMovieList((m) =>
      m.map((movie) =>
        movie.id === id ? { ...movie, watched: !movie.watched } : movie,
      ),
    );
  }

  async function handleFavorite(id) {
    const movie = movieList.find((m) => m.id === id);
    const { error } = await supabase
      .from("movies")
      .update({ favorite: !movie.favorite })
      .eq("id", id);
    if (error) {
      console.error(error);
      return;
    }
    setMovieList((m) =>
      m.map((movie) =>
        movie.id === id ? { ...movie, favorite: !movie.favorite } : movie,
      ),
    );
  }

  async function handleWatchList(id) {
    const movie = movieList.find((m) => m.id === id);
    const { error } = await supabase
      .from("movies")
      .update({ watchlist: !movie.watchlist })
      .eq("id", id);
    if (error) {
      console.error(error);
      return;
    }
    setMovieList((m) =>
      m.map((movie) =>
        movie.id === id ? { ...movie, watchlist: !movie.watchlist } : movie,
      ),
    );
  }

  function handleGenre(genre) {
    setMovieName("");
    setActiveGenre(genre);
    setMovieGenre(genre);
  }

  return (
    <div className="container">
      <div className="app">
        <Header />

        <div className="app-body">
          <SideBar
            activeGenre={activeGenre}
            setActiveGenre={setActiveGenre}
            handleGenre={handleGenre}
            movieList={movieList}
            movieName={movieName}
            setMovieName={setMovieName}
            movieGenre={movieGenre}
            setMovieGenre={setMovieGenre}
          />

          <MovieList
            activeGenre={activeGenre}
            setActiveGenre={setActiveGenre}
            handleGenre={handleGenre}
            handleWatched={handleWatched}
            handleFavorite={handleFavorite}
            handleWatchList={handleWatchList}
            movieList={movieList}
            setMovieList={setMovieList}
            openForm={openForm}
            setOpenForm={setOpenForm}
            movieName={movieName}
            setMovieName={setMovieName}
            movieGenre={movieGenre}
            setMovieGenre={setMovieGenre}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
