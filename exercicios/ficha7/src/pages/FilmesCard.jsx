import { useEffect, useState } from 'react'
import axios from 'axios'
import CardView from '../Components/CardView'

const API_KEY = 'SUBSTITUI_PELA_TUA_API_KEY'

function FilmesCard() {
  const [filmes, setFilmes] = useState([])

  useEffect(() => {
    axios
      .get(`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=pt-PT`)
      .then(res => {
        const dados = res.data.results.map(f => ({
          Título: f.title,
          Avaliação: f.vote_average,
          Lançamento: f.release_date,
        }))
        setFilmes(dados)
      })
      .catch(err => console.error(err))
  }, [])

  return (
    <div>
      <h2>Filmes Populares</h2>
      <CardView dados={filmes} />
    </div>
  )
}

export default FilmesCard
