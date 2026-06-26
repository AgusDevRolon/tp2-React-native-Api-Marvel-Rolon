import React, { createContext, useCallback, useContext, useEffect, useReducer } from 'react';
import characterReducer, { initialState } from '../reducers/characterReducer.js';

// Create the global character context.
const CharacterContext = createContext();

export const useCharacterContext = () => {
  const context = useContext(CharacterContext);
  if (!context) {
    throw new Error('useCharacterContext debe usarse dentro de CharacterProvider');
  }
  return context;
};

export const CharacterProvider = ({ children }) => {
  const [state, dispatch] = useReducer(characterReducer, initialState);
  const API_URL = 'http://localhost:3000/api/personajes';

  // Fetch the character list from backend and update state.
  const fetchCharacters = useCallback(async () => {
    dispatch({ type: 'FETCH_START' });
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('Error al cargar personajes');
      }
      const data = await response.json();
      dispatch({ type: 'FETCH_SUCCESS', payload: data });
    } catch (error) {
      dispatch({ type: 'FETCH_ERROR', payload: error.message });
    }
  }, []);

  // Create a new character and add it to global state.
  const createCharacter = useCallback(async (characterData) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(characterData),
      });
      if (!response.ok) {
        throw new Error('Error al crear personaje');
      }
      const data = await response.json();
      dispatch({ type: 'ADD_CHARACTER', payload: data });
    } catch (error) {
      dispatch({ type: 'FETCH_ERROR', payload: error.message });
      throw error;
    }
  }, []);

  // Update an existing character and update global state.
  const updateCharacter = useCallback(async (id, characterData) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(characterData),
      });
      if (!response.ok) {
        throw new Error('Error al actualizar personaje');
      }
      const data = await response.json();
      dispatch({ type: 'UPDATE_CHARACTER', payload: data });
    } catch (error) {
      dispatch({ type: 'FETCH_ERROR', payload: error.message });
      throw error;
    }
  }, []);

  // Delete a character from the backend and global state.
  const deleteCharacter = useCallback(async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Error al eliminar personaje');
      }
      dispatch({ type: 'DELETE_CHARACTER', payload: id });
    } catch (error) {
      dispatch({ type: 'FETCH_ERROR', payload: error.message });
      throw error;
    }
  }, []);

  const setEditingCharacter = useCallback((character) => {
    dispatch({ type: 'SET_EDITING_CHAR', payload: character });
  }, []);

  const clearEditingCharacter = useCallback(() => {
    dispatch({ type: 'CLEAR_EDITING_CHAR' });
  }, []);

  useEffect(() => {
    fetchCharacters();
  }, [fetchCharacters]);

  return (
    <CharacterContext.Provider
      value={{
        state,
        fetchCharacters,
        createCharacter,
        updateCharacter,
        deleteCharacter,
        setEditingCharacter,
        clearEditingCharacter,
      }}
    >
      {children}
    </CharacterContext.Provider>
  );
};
