import { useState } from "react"


function AddMovie({moveList, setMovieList, openForm, setOpenForm}){

  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [genre, setGenre] = useState("");
  const [image, setImage] = useState("");

  function handleAddMovie(e){

    e.preventDefault();

    if(!title || !year || genre === "" || !image) return;

    const newMovie = {
      title, 
      year, 
      genre, 
      image,
      watched: false,
      watchList: false,
      favorite: false 
    }

    setMovieList(m => [...m, newMovie])

    setTitle("");
    setGenre("");
    setYear("");
    setImage("");
    setOpenForm(!openForm);
  }

    return (
        <form className='add-form' onSubmit={handleAddMovie}>
            <input type='text' value={title} onChange={(e) => setTitle(e.target.value)} placeholder='Enter a movie name...'/>

            <input type='text' value={year} onChange={(e) => setYear(e.target.value)} placeholder='Enter a movie year...'/>

            <select value={genre} onChange={(e) => setGenre(e.target.value)}>
              <option value="" disabled="true">Enter Genre</option>
              <option value="Action">Action</option>
              <option value="Adventure">Adventure</option>
              <option value="Comedy">Comedy</option>
              <option value="Drama">Drama</option>
              <option value="Horror">Horror</option>
              <option value="Sci-fi">Sci-Fi</option>
              <option value="Thriller">Thriller</option>
            </select>

            <input type='text' value={image} onChange={(e) => setImage(e.target.value)} placeholder='Enter a movie image URL...'/>

            <button className='add-btn' type='submit'>Add Movie</button>

          </form>
    )
}

export default AddMovie