import React, { useState, useEffect } from 'react';

function CharacterForm({ onSubmit, editingCharacter, onCancel }) {
  const [formData, setFormData] = useState({
    nombre: '',
    alias: '',
    descripcion: '',
    url: '',
    universo: 'Marvel',
    poderes: ''
  });

  useEffect(() => {
    if (editingCharacter) {
      setFormData({
        nombre: editingCharacter.nombre || '',
        alias: editingCharacter.alias || '',
        descripcion: editingCharacter.descripcion || '',
        url: editingCharacter.url || '',
        universo: editingCharacter.universo || 'Marvel',
        poderes: editingCharacter.poderes ? editingCharacter.poderes.join(', ') : ''
      });
    } else {
      setFormData({
        nombre: '',
        alias: '',
        descripcion: '',
        url: '',
        universo: 'Marvel',
        poderes: ''
      });
    }
  }, [editingCharacter]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nombre.trim() || !formData.alias.trim()) {
      alert('Nombre y alias son obligatorios');
      return;
    }
    if (formData.url && !formData.url.startsWith('http')) {
      alert('La URL debe comenzar con http o https');
      return;
    }

    // Procesar poderes: convertir string separado por comas a array
    const poderesArray = formData.poderes
      .split(',')
      .map(poder => poder.trim())
      .filter(poder => poder.length > 0);

    const submitData = {
      ...formData,
      poderes: poderesArray.length > 0 ? poderesArray : null
    };

    onSubmit(submitData);
    if (!editingCharacter) {
      setFormData({
        nombre: '',
        alias: '',
        descripcion: '',
        url: '',
        universo: 'Marvel',
        poderes: ''
      });
    }
  };

  const handleCancel = () => {
    setFormData({
      nombre: '',
      alias: '',
      descripcion: '',
      url: '',
      universo: 'Marvel',
      poderes: ''
    });
    onCancel();
  };

  return (
    <form className="character-form" onSubmit={handleSubmit}>
      <h2>{editingCharacter ? 'Editar Personaje' : 'Crear Nuevo Personaje'}</h2>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="nombre">Nombre *</label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            placeholder="Ej: Iron Man"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="alias">Alias *</label>
          <input
            type="text"
            id="alias"
            name="alias"
            value={formData.alias}
            onChange={handleChange}
            placeholder="Ej: Tony Stark"
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="url">URL de Imagen</label>
        <input
          type="url"
          id="url"
          name="url"
          value={formData.url}
          onChange={handleChange}
          placeholder="https://ejemplo.com/imagen.jpg"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="universo">Universo</label>
          <select
            id="universo"
            name="universo"
            value={formData.universo}
            onChange={handleChange}
          >
            <option value="Marvel">Marvel</option>
            <option value="DC">DC</option>
            <option value="Otro">Otro</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="poderes">Poderes</label>
          <input
            type="text"
            id="poderes"
            name="poderes"
            value={formData.poderes}
            onChange={handleChange}
            placeholder="Ej: Fuerza, Vuelo, Inteligencia (separados por coma)"
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="descripcion">Descripción</label>
        <textarea
          id="descripcion"
          name="descripcion"
          value={formData.descripcion}
          onChange={handleChange}
          placeholder="Descripción del personaje..."
          rows="3"
        />
      </div>

      <div className="form-buttons">
        {editingCharacter && (
          <button type="button" className="btn btn-secondary" onClick={handleCancel}>
            Cancelar
          </button>
        )}
        <button type="submit" className="btn btn-primary">
          {editingCharacter ? 'Actualizar' : 'Crear'}
        </button>
      </div>
    </form>
  );
}

export default CharacterForm;