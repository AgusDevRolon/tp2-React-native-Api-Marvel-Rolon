import React, { useEffect, useState } from 'react';
import { useCharacterContext } from './context/CharacterContext.jsx';
import Navbar from './components/Navbar.jsx';
import SearchBar from './components/SearchBar.jsx';
import CharacterForm from './components/CharacterForm.jsx';
import CharacterList from './components/CharacterList.jsx';
import './App.css';

// App now consumes the global character state and actions from CharacterContext.
function App() {
  const { state, createCharacter, updateCharacter, deleteCharacter, setEditingCharacter, clearEditingCharacter } = useCharacterContext();
  const { characters, loading, error, editingCharacter } = state;
  const [filteredCharacters, setFilteredCharacters] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (searchTerm === '') {
      setFilteredCharacters(characters);
    } else {
      const filtered = characters.filter((char) =>
        char.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        char.alias.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredCharacters(filtered);
    }
  }, [characters, searchTerm]);

  const handleEdit = (character) => {
    setEditingCharacter(character);
  };

  const handleCancelEdit = () => {
    clearEditingCharacter();
  };

  return (
    <div className="app">
      <Navbar />
      <div className="container">
        <header className="hero">
          <h1>PERSONAJES DE MARVEL COMICS!</h1>
          <p>Explora el catalogo de personajes del universo Marvel</p>
        </header>

        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        <CharacterForm
          onSubmit={editingCharacter ? (data) => updateCharacter(editingCharacter.id, data) : createCharacter}
          editingCharacter={editingCharacter}
          onCancel={handleCancelEdit}
        />

        {loading && <div className="loading">Cargando personajes...</div>}
        {error && <div className="error">Error: {error}</div>}

        <CharacterList
          characters={filteredCharacters}
          onEdit={handleEdit}
          onDelete={deleteCharacter}
        />
      </div>
    </div>
  );
}

export default App;
