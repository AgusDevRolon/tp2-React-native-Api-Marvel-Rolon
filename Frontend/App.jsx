import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import SearchBar from './components/SearchBar.jsx';
import CharacterForm from './components/CharacterForm.jsx';
import CharacterList from './components/CharacterList.jsx';
import './App.css';

function App() {
  const [characters, setCharacters] = useState([]);
  const [filteredCharacters, setFilteredCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingCharacter, setEditingCharacter] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch characters on load
  useEffect(() => {
    fetchCharacters();
  }, []);

  // Filter characters based on search term
  useEffect(() => {
    if (searchTerm === '') {
      setFilteredCharacters(characters);
    } else {
      const filtered = characters.filter(char =>
        char.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        char.alias.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredCharacters(filtered);
    }
  }, [characters, searchTerm]);

  const fetchCharacters = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:3000/api/personajes');
      if (!response.ok) {
        throw new Error('Error al cargar personajes');
      }
      const data = await response.json();
      setCharacters(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const createCharacter = async (characterData) => {
    try {
      const response = await fetch('http://localhost:3000/api/personajes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(characterData),
      });
      if (!response.ok) {
        throw new Error('Error al crear personaje');
      }
      await fetchCharacters(); // Refresh list
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  const updateCharacter = async (id, characterData) => {
    try {
      const response = await fetch(`http://localhost:3000/api/personajes/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(characterData),
      });
      if (!response.ok) {
        throw new Error('Error al actualizar personaje');
      }
      await fetchCharacters(); // Refresh list
      setEditingCharacter(null);
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  const deleteCharacter = async (id) => {
    if (!window.confirm('¿Estás seguro de que quieres eliminar este personaje?')) {
      return;
    }
    try {
      const response = await fetch(`http://localhost:3000/api/personajes/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Error al eliminar personaje');
      }
      await fetchCharacters(); // Refresh list
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  const handleEdit = (character) => {
    setEditingCharacter(character);
  };

  const handleCancelEdit = () => {
    setEditingCharacter(null);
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
