import Header from './Header';
import SideBar from './SideBar';
import MovieList from './MovieList';
import movieData from "./movieData.js";
import { useState } from "react";
function App() {

   const [movieList, setMovieList] = useState(movieData);
   const [openForm, setOpenForm] = useState(false);
  const [movieName, setMovieName] = useState("");
  const [movieGenre, setMovieGenre] = useState("");
  const [activeGenre, setActiveGenre] = useState('');


  function handleWatched(name){

    setMovieList(m => m.map( movie => movie.title === name ? {...movie, watched: !movie.watched} : movie))

  }
  function handleFavorite(name){

    setMovieList(m => m.map( movie => movie.title === name ? {...movie, favorite: !movie.favorite} : movie))

  }
  function handleWatchList(name){

    setMovieList(m => m.map( movie => movie.title === name ? {...movie, watchlist: !movie.watchlist} : movie))

  }


    function handleGenre(genre){

      setMovieName("")
      setActiveGenre(genre);
      setMovieGenre(genre)

    }
  
  return (
    <div className="container">
      
      <div className="app">
        <Header />

        <div className='app-body'>
          
          <SideBar activeGenre={activeGenre} setActiveGenre={setActiveGenre} handleGenre={handleGenre} movieList={movieList} movieName={movieName} setMovieName={setMovieName} movieGenre={movieGenre} setMovieGenre={setMovieGenre} />

          <MovieList 
           activeGenre={activeGenre} setActiveGenre={setActiveGenre} handleGenre={handleGenre}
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
