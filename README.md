## TP4 - Memoización y optimización
Para el Trabajo Práctico N°4 se agregó:
- `App.jsx` usa `useMemo` para memorizar la lista filtrada basada en `searchTerm` y `characters`.
- `CharacterContext.jsx` usa `useCallback` para memorizar las funciones de CRUD (`fetchCharacters`, `createCharacter`, `updateCharacter`, `deleteCharacter`, `setEditingCharacter`, `clearEditingCharacter`).
- `CharacterCard.jsx` está envuelto con `React.memo` para evitar renders innecesarios cuando sus props no cambian.

Estos cambios optimizan el rendimiento del frontend al reducir renders y cálculos repetidos.

Esto completa la consigna del TP3 al aplicar Context API, Provider, useContext y useReducer, y además cumple TP4 con memo, useMemo y useCallback.
