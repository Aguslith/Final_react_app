import React from 'react';
import { Link } from 'react-router-dom';

const Home = ({ products }) => {
  const totalProducts = products.length;
  const totalValue = products.reduce((sum, product) => sum + (product.price * product.stock), 0);
  const lowStock = products.filter(product => product.stock <= 5).length;
//Cartel del inicio de bienvenida y el stock
  return (
    <div className="main-content">
      <div className="container">
        <div className="welcome-section">
          <h1>Bienvenido al Sistema de Inventario</h1>
          <p>Gestiona tu stock de productos electrónicos de manera eficiente</p>
          <Link to="/products" className="btn btn-primary">
            Ver Todos los Productos
          </Link>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>{totalProducts}</h3>
            <p>Productos Totales</p>
          </div>
          <div className="stat-card">
            <h3>${totalValue.toFixed(2)}</h3>
            <p>Valor Total del Inventario</p>
          </div>
          <div className="stat-card">
            <h3>{lowStock}</h3>
            <p>Productos con Stock Bajo</p>
          </div>
        </div>

        <div className="card">
          <h2>Productos Recientes</h2>
          {products.slice(0, 3).map(product => (
            <div key={product.id} style={{ 
              padding: '1rem', 
              borderBottom: '1px solid var(--border-color)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <h4>{product.name}</h4>
                <p>{product.category} - ${product.price.toFixed(2)}</p>
              </div>
              <span className={`product-stock ${product.stock <= 5 ? 'stock-low' : 'stock-high'}`}>
                {product.stock} unidades
              </span>
            </div>
          ))}
          {products.length === 0 && (
            <p style={{ textAlign: 'center', padding: '2rem' }}>
              No hay productos en el inventario. <Link to="/add-product">Agrega el primero</Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;