import React from 'react';
import { Link } from 'react-router-dom';

//funciona para eliminar productos
const ProductList = ({ products, onDelete, viewMode = 'grid' }) => {
  const getStockClass = (stock) => {
    if (stock > 20) return 'stock-high';
    if (stock > 5) return 'stock-medium';
    return 'stock-low';
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`¿Estás seguro de que quieres eliminar "${name}"?`)) {
      onDelete(id);
    }
  };

  if (viewMode === 'table') {
    return (
      <table className="products-table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Categoría</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td>
                <strong>{product.name}</strong>
                <br />
                <small>{product.description}</small>
              </td>
              <td>{product.category}</td>
              <td>${product.price.toFixed(2)}</td>
              <td>
                <span className={`product-stock ${getStockClass(product.stock)}`}>
                  {product.stock} unidades
                </span>
              </td>
              <td>
                <div className="product-actions">
                  <Link to={`/edit-product/${product.id}`} className="btn btn-warning">
                    Editar
                  </Link>
                  <button 
                    onClick={() => handleDelete(product.id, product.name)}
                    className="btn btn-danger"
                  >
                    Eliminar
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }

  return (
    <div className="products-grid">
      {products.map(product => (
        <div key={product.id} className="product-card">
          <h3>{product.name}</h3>
          <p><strong>Categoría:</strong> {product.category}</p>
          <p className="product-price">${product.price.toFixed(2)}</p>
          <p>{product.description}</p>
          <span className={`product-stock ${getStockClass(product.stock)}`}>
            Stock: {product.stock} unidades
          </span>
          <div className="product-actions">
            <Link to={`/edit-product/${product.id}`} className="btn btn-warning">
              Editar
            </Link>
            <button 
              onClick={() => handleDelete(product.id, product.name)}
              className="btn btn-danger"
            >
              Eliminar
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;