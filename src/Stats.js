
function Stats({movieList}){

    const watchedTotal = movieList.reduce((count, movie) => {
        return movie.watched ? count + 1 : count
    }, 0);

    const watchListTotal = movieList.reduce( (count, movie) => {
        return movie.watchlist ? count + 1 : count
    }, 0)

    const favoriteTotal = movieList.reduce( (count, movie) => {
        return movie.favorite ? count + 1 : count
    }, 0)

    return (
        <div className='stats'>
            <p>Your Stats</p>
            <hr />
              <div className='stats-column'>
                <div>
                  <span>Total Movies</span>
                  <span>{movieList.length}</span>
                </div>
                <div>
                  <span>Watched</span>
                  <span>{watchedTotal}</span>
                </div>
                <div>
                  <span>WatchList</span>
                  <span>{watchListTotal}</span>
                </div>
                <div>
                  <span>Favorites</span>
                  <span>{favoriteTotal}</span>
                </div>
              </div>
          </div>
    )
}

export default Stats;