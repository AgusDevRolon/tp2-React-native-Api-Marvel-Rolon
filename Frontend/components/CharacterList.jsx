import React from 'react';
import CharacterCard from './CharacterCard.jsx';

function CharacterList({ characters, onEdit, onDelete }) {
  if (characters.length === 0) {
    return (
      <div className="empty-state">
        <h3>No se encontraron personajes</h3>
        <p>Intenta con una búsqueda diferente o crea un nuevo personaje.</p>
      </div>
    );
  }

  return (
    <div className="character-list">
      {characters.map(character => (
        <CharacterCard
          key={character.id}
          character={character}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default CharacterList;