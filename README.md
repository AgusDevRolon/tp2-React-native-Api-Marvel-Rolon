## TP3 - Cambios realizados y cómo funciona
En el Trabajo Práctico N°3 se actualizó la aplicación para usar estado global con Context API y useReducer.

Qué se modificó:
- Se agregó `Frontend/context/CharacterContext.jsx` para crear el contexto global con `createContext`.
- Se agregó `Frontend/reducers/characterReducer.js` para manejar el estado con `useReducer`.
- Se envolvió el componente `App` en `Frontend/main.jsx` con `CharacterProvider`.
- `App.jsx` ahora consume el estado global y las acciones con el hook `useCharacterContext()`.

Qué gestiona el estado global:
- `characters`: lista de personajes
- `loading`: bandera de carga
- `error`: mensaje de error
- `editingCharacter`: personaje seleccionada para editar

Qué acciones implementa el reducer:
- `FETCH_START` / `FETCH_SUCCESS` / `FETCH_ERROR`
- `ADD_CHARACTER` (agregar elemento)
- `UPDATE_CHARACTER` (editar elemento)
- `DELETE_CHARACTER` (eliminar elemento)
- `SET_EDITING_CHAR` / `CLEAR_EDITING_CHAR`

Cómo funciona:
- `CharacterProvider` realiza la carga inicial de personajes desde el backend y actualiza el estado global.
- Las funciones `createCharacter`, `updateCharacter` y `deleteCharacter` se ejecutan en el provider y despachan las acciones correspondientes al reducer.
- `App.jsx` usa el estado global para mostrar la lista y el formulario, y pasa los resultados a los componentes de UI.
- El contexto hace que cualquier componente del frontend pueda acceder al estado global sin pasar props de forma profunda.

Esto completa la consigna del TP3 al aplicar Context API, Provider, useContext y useReducer sobre la aplicación desarrollada en el TP2.
