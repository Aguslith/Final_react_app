import React from 'react';

const MockControls = ({ onGenerateMockData, onResetData, loading }) => {
  return (
    <div className="card">
      <h3>🛠️ Controles de Mockup</h3>
      <p>Herramientas de desarrollo para gestionar datos de prueba</p>
      
      <div className="mock-controls">
        <button 
          className="btn btn-warning"
          onClick={() => onGenerateMockData(10)}
          disabled={loading}
        >
          Generar 10 productos de prueba
        </button>
        
        <button 
          className="btn btn-info"
          onClick={() => onGenerateMockData(50)}
          disabled={loading}
        >
          Generar 50 productos de prueba
        </button>
        
        <button 
          className="btn btn-danger"
          onClick={onResetData}
          disabled={loading}
        >
          Resetear a datos iniciales
        </button>
      </div>
      
      <small style={{ color: 'var(--secondary-color)' }}>
        Estos controles son solo para desarrollo y testing
      </small>
    </div>
  );
};

export default MockControls;