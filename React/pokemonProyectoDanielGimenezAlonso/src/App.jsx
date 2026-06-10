import { useState } from 'react'
import './App.css'
import PokeList from './components/PokeList'
import PokemonDetails from './components/PokemonDetails';

function App() {
  const [selectedPokemon, setSelectPokemon] = useState();
  const [count, setCount] = useState(0)

  return (
    <>
    {selectedPokemon && (
      <div>
        <h2>Pokemon Seleccionado</h2>
        <PokemonDetails pokemon={selectedPokemon}></PokemonDetails>
      </div>
    )}
     <h2>Lista de Pokémon</h2>

     <PokeList selectPokemon = {setSelectPokemon}></PokeList>
    </>
  )
}

export default App
