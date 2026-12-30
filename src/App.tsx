import { getPokemonList } from "./features/pokemon/services/pokemonService";

async function App() {
  const res = await getPokemonList();
  console.log(res);

  return (
    <>
      <div>My Pokedex</div>
    </>
  );
}

export default App;
