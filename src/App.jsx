import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Products from './pages/Products';
import AddProduct from './pages/AddProduct';
import EditProduct from './pages/EditProduct';
import { useTheme } from './hooks/useTheme';
import { useMockProducts } from './hooks/useMockProducts';

function App() {
  const { isDarkMode, toggleTheme } = useTheme();
  const { 
    products, 
    loading, 
    error, 
    createProduct, 
    updateProduct, 
    deleteProduct,
    getStats 
  } = useMockProducts();

  // Manejar errores globales
  if (error) {
    console.error('Error en la aplicación:', error);
  }

  return (
    <div className="App">
      <Header isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      
      {/* Mostrar loading global */}
      {loading && (
        <div className="loading-overlay">
          <div className="loading-spinner">Cargando...</div>
        </div>
      )}
      
      {/* Mostrar error global */}
      {error && (
        <div className="error-banner">
          Error: {error}
        </div>
      )}
      
      <Routes>
        <Route 
          path="/" 
          element={<Home products={products} loading={loading} getStats={getStats} />} 
        />
        <Route 
          path="/products" 
          element={
            <Products 
              products={products} 
              loading={loading}
              onDeleteProduct={deleteProduct} 
            />
          } 
        />
        <Route 
          path="/add-product" 
          element={<AddProduct onAddProduct={createProduct} loading={loading} />} 
        />
        <Route 
          path="/edit-product/:id" 
          element={
            <EditProduct 
              products={products} 
              onUpdateProduct={updateProduct} 
              loading={loading}
            />
          } 
        />
      </Routes>
    </div>
  );
}

export default App;