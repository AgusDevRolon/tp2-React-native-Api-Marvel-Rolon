import React from 'react';

function CharacterCard({ character, onEdit, onDelete }) {
  const imageStyle = character.url
    ? { backgroundImage: `url('${character.url}')`, backgroundSize: 'cover', backgroundPosition: 'center' }
    : {};

  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('es-ES');
  };

  return (
    <div className="character-card">
      <div style={{
        ...imageStyle,
        height: character.url ? '150px' : 'auto',
        backgroundColor: character.url ? 'transparent' : '#333',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: character.url ? '10px' : '0',
        borderRadius: character.url ? '5px' : '0',
      }}>
        {!character.url && <span style={{ fontSize: '2rem', color: '#ED1D24' }}>{character.nombre.charAt(0)}</span>}
      </div>
      <h3>{character.nombre}</h3>
      <h4>{character.alias}</h4>
      {character.universo && (
        <p className="universo"><strong>Universo:</strong> {character.universo}</p>
      )}
      {character.poderes && character.poderes.length > 0 && (
        <p className="poderes"><strong>Poderes:</strong> {character.poderes.join(', ')}</p>
      )}
      {character.descripcion && (
        <p>{character.descripcion}</p>
      )}
      {character.created_at && (
        <p className="fecha"><small>Creado: {formatDate(character.created_at)}</small></p>
      )}
      <div className="card-actions">
        <button
          className="btn btn-secondary"
          onClick={() => onEdit(character)}
        >
          Editar
        </button>
        <button
          className="btn btn-primary"
          onClick={() => onDelete(character.id)}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}

export default React.memo(CharacterCard);