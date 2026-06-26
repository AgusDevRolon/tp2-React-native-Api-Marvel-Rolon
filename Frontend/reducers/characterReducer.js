export const initialState = {
  characters: [],
  loading: true,
  error: null,
  editingCharacter: null,
};

// Reducer para manejar el estado global de personajes.
// Recibe acciones desde CharacterContext y devuelve el nuevo estado.
const characterReducer = (state, action) => {
  switch (action.type) {
    case 'FETCH_START':
      return {
        ...state,
        loading: true,
        error: null,
      };
    case 'FETCH_SUCCESS':
      return {
        ...state,
        characters: action.payload,
        loading: false,
        error: null,
      };
    case 'FETCH_ERROR':
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case 'ADD_CHARACTER':
      return {
        ...state,
        characters: [...state.characters, action.payload],
        editingCharacter: null,
        error: null,
      };
    case 'UPDATE_CHARACTER':
      return {
        ...state,
        characters: state.characters.map((character) =>
          character.id === action.payload.id ? action.payload : character
        ),
        editingCharacter: null,
        error: null,
      };
    case 'DELETE_CHARACTER':
      return {
        ...state,
        characters: state.characters.filter((character) => character.id !== action.payload),
        error: null,
      };
    case 'SET_EDITING_CHAR':
      return {
        ...state,
        editingCharacter: action.payload,
      };
    case 'CLEAR_EDITING_CHAR':
      return {
        ...state,
        editingCharacter: null,
      };
    default:
      return state;
  }
};

export default characterReducer;
