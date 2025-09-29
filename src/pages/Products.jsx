import React, { useState } from 'react';
import ProductList from '../components/ProductList';
import { mockService } from '../services/mockService';

const Products = ({ products, onDeleteProduct, loading }) => {
  const [viewMode, setViewMode] = useState('grid');
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState(null);

  const categories = ['all', ...new Set(products.map(p => p.category))];

  // Función de búsqueda mejorada
  const handleSearch = async (term) => {
    if (term.trim() === '') {
      setSearchResults(null);
      return;
    }
    
    try {
      const results = await mockService.searchProducts(term);
      setSearchResults(results);
    } catch (error) {
      console.error('Error en búsqueda:', error);
      setSearchResults([]);
    }
  };

  const displayedProducts = searchResults || products;

  const filteredProducts = displayedProducts.filter(product => {
    const matchesCategory = filter === 'all' || product.category === filter;
    const matchesSearch = searchTerm === '' || 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (product.sku && product.sku.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  if (loading) {
    return (
      <div className="main-content">
        <div className="container">
          <div className="loading">Cargando productos...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="container">
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h2>
              Gestión de Productos ({filteredProducts.length})
              {searchResults && <span style={{ fontSize: '0.8em', color: 'var(--secondary-color)' }}> - Resultados de búsqueda</span>}
            </h2>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <select 
                value={filter} 
                onChange={(e) => setFilter(e.target.value)}
                className="form-control"
                style={{ width: 'auto' }}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat === 'all' ? 'Todas las categorías' : cat}
                  </option>
                ))}
              </select>
              
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button 
                  className={`btn ${viewMode === 'grid' ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setViewMode('grid')}
                >
                  📊 Grid
                </button>
                <button 
                  className={`btn ${viewMode === 'table' ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setViewMode('table')}
                >
                  📋 Tabla
                </button>
              </div>
            </div>
          </div>

          <div className="form-group">
            <input
              type="text"
              placeholder="Buscar por nombre, descripción o SKU..." //busqueda mejorada
              className="form-control"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                handleSearch(e.target.value);
              }}
            />
          </div>

          {filteredProducts.length === 0 ? (
            <div className="empty-state">
              <h3>No se encontraron productos</h3>
              <p>Intenta con otros términos de búsqueda o cambia el filtro</p>
              {searchResults && (
                <button 
                  className="btn btn-primary"
                  onClick={() => {
                    setSearchTerm('');
                    setSearchResults(null);
                  }}
                >
                  Limpiar búsqueda
                </button>
              )}
            </div>
          ) : (
            <ProductList 
              products={filteredProducts} 
              onDelete={onDeleteProduct}
              viewMode={viewMode}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;