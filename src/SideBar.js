
import Squares2x2Icon from '@iconify-react/heroicons/squares-2x2';
import BookmarkOutlineIcon from '@iconify-react/material-symbols/bookmark-outline';
import CheckmarkOutlineIcon from '@iconify-react/carbon/checkmark-outline';
import HeartOutlineIcon from '@iconify-react/mdi/heart-outline';
import MovieOpenOutlineIcon from '@iconify-react/mdi/movie-open-outline';
import AdventureIcon from '@iconify-react/hugeicons/adventure';
import ComedyMaskRoundedIcon from '@iconify-react/material-symbols/comedy-mask-rounded';
import ShowTheaterDramaIcon from '@iconify-react/streamline-freehand/show-theater-drama';
import AlienIcon from '@iconify-react/boxicons/alien';
import EyeOutlineIcon from '@iconify-react/mdi/eye-outline';
import Stats from './Stats';

function SideBar({ movieName, setMovieName, movieGenre, setMovieGenre, movieList, activeGenre, setActiveGenre, handleGenre }) {

  const watchedTotal = movieList.reduce((count, movie) => {
        return movie.watched ? count + 1 : count
    }, 0);

    const watchListTotal = movieList.reduce( (count, movie) => {
        return movie.watchlist ? count + 1 : count
    }, 0)

    const favoriteTotal = movieList.reduce( (count, movie) => {
        return movie.favorite ? count + 1 : count
    }, 0)

    const actionMovies = movieList.filter(m => m.genre.includes("Action")).length;
    const adventureMovies = movieList.filter(m => m.genre.includes("Adventure")).length;
    const comedyMovies = movieList.filter(m => m.genre.includes("Comedy")).length;
    const dramaMovies = movieList.filter(m => m.genre.includes("Drama")).length;
    const scifiMovies = movieList.filter(m => m.genre.includes("Sci-Fi")).length;
    const thrillerMovies = movieList.filter(m => m.genre.includes("Thriller")).length;

    return(
        <div>
            <div className='side-bar'>

            <div className='filter-column'>
              <button className='side-btn active-btn'> <span><Squares2x2Icon height="1.5em" /> All Movies</span> </button>
              <button className='side-btn'> <span><BookmarkOutlineIcon height="1.5em"/> WatchList</span>  <span className='count'>{watchListTotal}</span> </button>
              <button className='side-btn'> <span><CheckmarkOutlineIcon height="1.5em" /> Watched</span> <span className='count'>{watchedTotal}</span> </button>
              <button className='side-btn'> <span><HeartOutlineIcon height="1.5em" /> Favorites</span>  <span className='count'>{favoriteTotal}</span> </button>
            </div>

            <p>GENRES</p>

            <div className='genre-column'>
              <button className={`side-btn ${activeGenre === '' ? 'active-genre' : ''}`} onClick={() => handleGenre('')}> <span><Squares2x2Icon height="1.5em" /> All Genres</span> <span className='count-genre'>{movieList.length}</span></button>
              <button className={`side-btn ${activeGenre === 'Action' ? 'active-genre' : ''}`} onClick={() => handleGenre('Action')}> <span><MovieOpenOutlineIcon height="1.5em" /> Action</span>  <span className='count-genre'>{actionMovies}</span> </button>
              <button className={`side-btn ${activeGenre === 'Adventure' ? 'active-genre' : ''}`} onClick={() => handleGenre('Adventure')}> <span><AdventureIcon height="1.5em" /> Adventure</span> <span className='count-genre'>{adventureMovies}</span> </button>
              <button className={`side-btn ${activeGenre === 'Comedy' ? 'active-genre' : ''}`} onClick={() => handleGenre('Comedy')}> <span><ComedyMaskRoundedIcon height="1.5em" /> Comedy</span>  <span className='count-genre'>{comedyMovies}</span> </button>
              <button className={`side-btn ${activeGenre === 'Drama' ? 'active-genre' : ''}`} onClick={() => handleGenre('Drama')}> <span><ShowTheaterDramaIcon height="1.5em" /> Drama</span>  <span className='count-genre'>{dramaMovies}</span> </button>
              <button className={`side-btn ${activeGenre === 'Sci-Fi' ? 'active-genre' : ''}`} onClick={() => handleGenre('Sci-Fi')}> <span><AlienIcon height="1.5em" /> Sci-Fi</span>  <span className='count-genre'>{scifiMovies}</span> </button>
              <button className={`side-btn ${activeGenre === 'Thriller' ? 'active-genre' : ''}`} onClick={() => handleGenre('Thriller')}> <span><EyeOutlineIcon height="1.5em" />   Thriller</span>  <span className='count-genre'>{thrillerMovies}</span> </button>
            </div>

          </div>

          <Stats movieList={movieList}/>
          </div>
    )
}

export default SideBar;