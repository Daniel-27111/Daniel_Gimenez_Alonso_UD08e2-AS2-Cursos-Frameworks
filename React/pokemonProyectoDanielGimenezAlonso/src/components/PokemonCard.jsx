import { useEffect, useState } from "react"
import"./PokemonCard.css";

function PokemonCard(props) {
const {pokemon, selectPokemon} = props;

    //const[pokemon, setPokemon] = useState({});
/*
    useEffect(() => {
        fetch("https://pokeapi.co/api/v2/pokemon/1")
        .then((response) => response.json())
        .then((data) => setPokemon(data))
    },[])
*/
  return (
    pokemon.id ? (
    <li className="poke-card" onClick={() => selectPokemon()}>
        <h2 className="pokemon-name">{pokemon.name}</h2>
        <img src={pokemon.sprites.front_default} 
        alt="pokemon img" 
        className="poke-img"></img>
         <h3 className="text">HP: {pokemon.stats[0].base_stat} </h3>
    </li>

   ): (
    <p className="loadin">Loading...</p>
   )
  )
}

export default PokemonCard