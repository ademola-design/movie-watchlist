import CheckBoldIcon from '@iconify-react/mdi/check-bold';
import HeartIcon from '@iconify-react/mdi/heart';
import BookmarkIcon from '@iconify-react/material-symbols/bookmark';
// import { useState } from 'react';

function Movie({movie, handleWatched, handleFavorite, handleWatchList}){

    // const [watched, setWatched] = useState(false)


    return (
        <div className='movie-card' style={{ '--movie-bg': `url(${movie.image})` }}>
                  <div className='movie-poster'>         
                        {movie.watched ?  <button onClick={() => handleWatched(movie.title)} className='watched'><CheckBoldIcon height="1em" /></button>: <button onClick={() => handleWatched(movie.title)} className='not-watched'></button>}            
                  </div>
                  <div className='movie-content'>
                      <h3>{movie.title}</h3>
                      <span>{movie.year}</span>
                      <span>{movie.genre}</span>
                      <div className='movie-actions'>
                          <button onClick={() => handleFavorite(movie.title)}><HeartIcon height="1em" style={{ color: movie.favorite ? 'red' : "white", transition: "all linear .4s"  }} /></button>
                          <button onClick={() => handleWatchList(movie.title)}> <BookmarkIcon height="1em" style={{ color: movie.watchlist ? "#5e51d1" : "white", transition: "all linear .4s" }} /> </button>
                      </div>
                  </div>
              </div>
    )
}

export default Movie;