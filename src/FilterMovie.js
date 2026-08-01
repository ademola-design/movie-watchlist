
function FilterMovie({ openForm, setOpenForm, movieGenre, movieName, setMovieGenre, setMovieName, activeGenre, setActiveGenre}) {

  function clearFilter() {
    setMovieName("");
    setMovieGenre("");
    setActiveGenre("")
  }

  return (
    <div className="filter-form">
      <form>
        <input
          type="text"
          value={movieName}
          onChange={(e) => setMovieName(e.target.value)}
          placeholder="Search movies / TV shows..."
        />

        <select
          value={movieGenre}
          onChange={(e) => setMovieGenre(e.target.value)}
        >
          <option value="" disabled>
            Enter Genre
          </option>
          <option value="Action">Action</option>
          <option value="Adventure">Adventure</option>
          <option value="Comedy">Comedy</option>
          <option value="Drama">Drama</option>
          <option value="Horror">Horror</option>
          <option value="Sci-fi">Sci-Fi</option>
          <option value="Thriller">Thriller</option>
        </select>
      </form>

      <button
        onClick={clearFilter}
        className="add-btn"
        type="button"
      >
        Clear Filter
      </button>
      <button
        onClick={() => setOpenForm(!openForm)}
        className="add-btn"
        type="button"
      >
        {openForm ? "Close" : "Add Movie"}
      </button>
    </div>
  );
}

export default FilterMovie;
