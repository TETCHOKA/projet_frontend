import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const BarreRecherche = () => {
  return (
    <div className="d-flex justify-content-center mt-5">
      <div className="d-flex bg-white shadow-sm" style={{ 
        width: 900, 
        borderRadius: 40,
        overflow: 'hidden'
      }}>
        {/* Premier champ: Praticien, Spécialité */}
        <div style={{ position: 'relative', flex: 1 }}>
          <i
            className="bi bi-search"
            style={{
              position: 'absolute',
              top: '50%',
              left: '15px',
              transform: 'translateY(-50%)',
              color: '#aaa',
              fontSize: '1.2rem'
            }}
          />
          <input
            type="text"
            className="form-control border-0 shadow-none ps-5"
            placeholder="Praticien, Spécialité"
            style={{ height: 60, borderRadius: 0 }}
          />
        </div>

        {/* Séparateur vertical */}
        <div className="border-end"></div>

        {/* Deuxième champ: Où ? */}
        <div style={{ position: 'relative', flex: 1 }}>
          <i
            className="bi bi-geo-alt"
            style={{
              position: 'absolute',
              top: '50%',
              left: '15px',
              transform: 'translateY(-50%)',
              color: '#aaa',
              fontSize: '1.2rem'
            }}
          />
          <input
            type="text"
            className="form-control border-0 shadow-none ps-5"
            placeholder="Où ?"
            style={{ height: 60, borderRadius: 0 }}
          />
        </div>

        {/* Bouton Rechercher */}
        <button
          className="btn btn-success px-4 m-1"
          style={{ borderRadius: '40px 40px 40px 40px', minWidth: 150 }}
        >
          Rechercher
        </button>
      </div>
    </div>
  );
};

export default BarreRecherche;