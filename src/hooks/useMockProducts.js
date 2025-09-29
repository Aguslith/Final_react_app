import { useState, useEffect } from 'react';
import { mockService } from '../services/mockService';

export const useMockProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Cargar productos
  const loadProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await mockService.getProducts();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Cargar productos al inicializar
  useEffect(() => {
    loadProducts();
  }, []);

  // Crear producto
  const createProduct = async (productData) => {
    setLoading(true);
    setError(null);
    try {
      const newProduct = await mockService.createProduct(productData);
      setProducts(prev => [...prev, newProduct]);
      return newProduct;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Actualizar producto
  const updateProduct = async (id, productData) => {
    setLoading(true);
    setError(null);
    try {
      const updatedProduct = await mockService.updateProduct(id, productData);
      setProducts(prev => prev.map(p => p.id === parseInt(id) ? updatedProduct : p));
      return updatedProduct;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Eliminar producto
  const deleteProduct = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await mockService.deleteProduct(id);
      setProducts(prev => prev.filter(p => p.id !== parseInt(id)));
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Buscar productos
  const searchProducts = async (query) => {
    setLoading(true);
    setError(null);
    try {
      const results = await mockService.searchProducts(query);
      return results;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Obtener estadísticas
  const getStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const stats = await mockService.getStats();
      return stats;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Generar datos mock
  const generateMockData = async (count = 50) => {
    setLoading(true);
    setError(null);
    try {
      await mockService.generateMockData(count);
      await loadProducts(); // Recargar los productos
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Resetear datos
  const resetData = async () => {
    setLoading(true);
    setError(null);
    try {
      await mockService.resetData();
      await loadProducts(); // Recargar los productos
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    products,
    loading,
    error,
    createProduct,
    updateProduct,
    deleteProduct,
    searchProducts,
    getStats,
    generateMockData,
    resetData,
    refetch: loadProducts
  };
};