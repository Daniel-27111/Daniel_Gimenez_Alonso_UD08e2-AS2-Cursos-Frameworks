import React, { useEffect } from 'react'

function MovieList() {

    const movies = ["Lord of the Rings","Star wars","Dune"]

    const HtmlMovies = movies.map((movie, index)=> {
        return <p key={movie}>{index + 1} - {movie}</p>
    })

    useEffect(() => {
      console.log("movieList rendered")
    },[])

  return (
    <section>
    <h2>Movies</h2>

    {HtmlMovies}
    </section>
  )
}

export default MovieList