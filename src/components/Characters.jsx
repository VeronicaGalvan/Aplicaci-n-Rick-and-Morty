import React from 'react';

const Characters = ({ characters, setCharacters, info, reqApi }) => {
  const resetCharacters = () => {
    setCharacters(null);
  };

  const handleNext = () => {
    if (info?.next) reqApi(String(info.next));
  };

  const handlePrev = () => {
    if (info?.prev) reqApi(String(info.prev));
  };

  return (
    <div className="characters">
     
      <div className="navigation">
        <button onClick={handlePrev} disabled={!info?.prev} className="nav-btn">
          ⬅ Anterior
        </button>

        <span className="page-info">
          Página {info ? (info.prev ? parseInt(new URL(info.prev).searchParams.get('page')) + 1 : 1) : 1} de {info?.pages || 1}
        </span>

        <button onClick={handleNext} disabled={!info?.next} className="nav-btn">
          Siguiente ➡
        </button>
      </div>

     
      <div className="container-characters">
        {characters.map((character) => (
          <div className="character-container" key={character.id}>
            
            <div>
              <img src={character.image} alt={character.name} />
            </div>

            
            <div>
              <h3>{character.name}</h3>
              <h6>
                {character.status === 'Alive' ? (
                  <>
                    <span className="alive" /> Alive
                  </>
                ) : character.status === 'Dead' ? (
                  <>
                    <span className="dead" /> Dead
                  </>
                ) : (
                  <>
                    <span className="unknown" /> Unknown
                  </>
                )}
              </h6>

              <p>
                <span className="text-grey">Episodios:</span> {character.episode.length}
              </p>
              <p>
                <span className="text-grey">Especie:</span> {character.species}
              </p>
              <p>
                <span className="text-grey">Género:</span> {character.gender}
              </p>
              <p>
                <span className="text-grey">Origen:</span> {character.origin.name}
              </p>
            </div>
          </div>
        ))}
      </div>

      
      <span className="back-home" onClick={resetCharacters}>
        ⬅ Volver al inicio
      </span>
    </div>
  );
};

export default Characters;
