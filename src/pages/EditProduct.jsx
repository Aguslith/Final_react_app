import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ProductForm from '../components/ProductForm';

const EditProduct = ({ products, onUpdateProduct }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const product = products.find(p => p.id === parseInt(id));

  const handleSave = (productData) => {
    onUpdateProduct(parseInt(id), productData);
    navigate('/products');
  };

  if (!product) {
    return (
      <div className="main-content">
        <div className="container">
          <div className="card">
            <h2>Producto no encontrado</h2>
            <p>El producto que intentas editar no existe.</p>
            <button onClick={() => navigate('/products')} className="btn btn-primary">
              Volver a Productos
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="container">
        <ProductForm 
          product={product} 
          onSave={handleSave} 
          isEdit={true} 
        />
      </div>
    </div>
  );
};

export default EditProduct;