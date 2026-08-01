import MovieOpenOutlineIcon from '@iconify-react/mdi/movie-open-outline';
import StarOutlineRoundedIcon from '@iconify-react/material-symbols-light/star-outline-rounded';


function Header(){
    return(
        <div className="app-title">
          <div><MovieOpenOutlineIcon height="5em" /></div>

          <div>
            <h1 className='title'>Movie WatchList <StarOutlineRoundedIcon height="1.5em" style={{ color: '#5e51d1' }} /></h1>
            <p className='desc'>Track movies you want to watch or have already watched</p>
          </div>
        </div>
    )
}

export default Header;