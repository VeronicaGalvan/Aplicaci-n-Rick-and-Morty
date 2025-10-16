import imagenRickMorty from '../img/rick-morty.png'
import { useState } from 'react'
import Characters from './components/Characters'
import './App.css'

const App = () => {
  const [characters, setCharacters] = useState(null);
  const [info, setInfo] = useState(null);
  const [search, setSearch] = useState("");

   
  const reqApi = async (url = 'https://rickandmortyapi.com/api/character') => {
  try {
    
    const validUrl = typeof url === 'string' ? url : url?.href || '';

    
    let requestUrl;
    try {
      requestUrl = new URL(validUrl || 'https://rickandmortyapi.com/api/character');
    } catch {
      console.warn("URL inválida:", url);
      return;
    }

    console.log("Llamando a:", requestUrl.href);

    const response = await fetch(requestUrl.href);

    if (!response.ok) {
      throw new Error(`Error HTTP ${response.status}`);
    }

    const data = await response.json();

    setCharacters(data.results);
    setInfo(data.info);
  } catch (error) {
    console.error("Error al obtener personajes:", error);
    alert("Hubo un problema al conectar con la API. Revisa la consola.");
  }
};


  const searchCharacter = async (e) => {
    e.preventDefault();
    if (search.trim() === '') {
      reqApi();
      return;
    }

    try {
      const response = await fetch(`https://rickandmortyapi.com/api/character/?name=${search}`);
      if (!response.ok) throw new Error(`Error HTTP ${response.status}`);

      const data = await response.json();

      if (data.error) {
        alert("No se encontraron personajes con ese nombre");
        return;
      }

      setCharacters(data.results);
      setInfo(data.info);
      setSearch("");
    } catch (error) {
      console.error("Error en la búsqueda:", error);
      alert("No se pudo buscar el personaje.");
    }
  };

  return (
    <div className='App'>
      <header>
        <h1 className='title'>Rick & Morty</h1>

        {characters ? (
          <>
            <form onSubmit={searchCharacter} className="search-form">
              <input 
                type="text"
                placeholder="Buscar personaje por nombre..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="search-input"
              />
              <button type="submit" className="btn-search">Buscar</button>
            </form>

            <Characters 
              characters={characters}
              setCharacters={setCharacters}
              info={info}
              reqApi={reqApi}
            />
          </>
        ) : (
          <>
            <img src={imagenRickMorty} alt='Rick&Morty' className='img-home' />
            <br />
            <button onClick={reqApi} className='btn-search'>Ver Personajes</button>
          </>
        )}
      </header>
    </div>
  );
};

export default App;
