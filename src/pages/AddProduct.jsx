import React from 'react';
import { useNavigate } from 'react-router-dom';
import ProductForm from '../components/ProductForm';

const AddProduct = ({ onAddProduct }) => {
  const navigate = useNavigate();

  const handleSave = (productData) => {
    onAddProduct(productData);
    navigate('/products');
  };

  return (
    <div className="main-content">
      <div className="container">
        <ProductForm onSave={handleSave} />
      </div>
    </div>
  );
};

export default AddProduct;