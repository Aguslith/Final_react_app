// Simulación de una API REST con datos mock
class MockService {
  constructor() {
    this.products = this.loadInitialData();
    this.nextId = this.products.length > 0 ? Math.max(...this.products.map(p => p.id)) + 1 : 1;
    this.delay = 500; // Simular delay de red
  }

  loadInitialData() {
    const saved = localStorage.getItem('mock_products');
    if (saved) {
      return JSON.parse(saved);
    }
    
    // Datos iniciales de ejemplo
    return [
      {
        id: 1,
        name: "iPhone 14 Pro",
        category: "Smartphone",
        price: 999.99,
        stock: 25,
        description: "Último modelo de iPhone con Dynamic Island",
        image: "📱",
        sku: "APP-IP14P-001"
      },
      {
        id: 2,
        name: "Samsung Galaxy S23",
        category: "Smartphone",
        price: 849.99,
        stock: 30,
        description: "Flagship de Samsung con cámara de 200MP",
        image: "📱",
        sku: "SAM-GS23-002"
      },
      {
        id: 3,
        name: "MacBook Air M2",
        category: "Laptop",
        price: 1199.99,
        stock: 15,
        description: "Laptop ultradelgada con chip M2",
        image: "💻",
        sku: "APP-MBA2-003"
      },
      {
        id: 4,
        name: "Sony WH-1000XM5",
        category: "Audífonos",
        price: 399.99,
        stock: 40,
        description: "Audífonos noise cancelling premium",
        image: "🎧",
        sku: "SON-WHX5-004"
      },
      {
        id: 5,
        name: "iPad Air 5ta Gen",
        category: "Tablet",
        price: 599.99,
        stock: 20,
        description: "Tablet versátil con chip M1",
        image: "📟",
        sku: "APP-IPA5-005"
      },
      {
        id: 6,
        name: "Apple Watch Series 8",
        category: "Wearable",
        price: 399.99,
        stock: 35,
        description: "Smartwatch con monitor de salud avanzado",
        image: "⌚",
        sku: "APP-AW8-006"
      }
    ];
  }

  saveToStorage() {
    localStorage.setItem('mock_products', JSON.stringify(this.products));
  }

  // Simular delay de red
  async simulateDelay() {
    return new Promise(resolve => setTimeout(resolve, this.delay));
  }

  // Obtener todos los productos
  async getProducts() {
    await this.simulateDelay();
    return [...this.products]; // Retornar copia
  }

  // Obtener producto por ID
  async getProductById(id) {
    await this.simulateDelay();
    const product = this.products.find(p => p.id === parseInt(id));
    if (!product) {
      throw new Error(`Producto con ID ${id} no encontrado`);
    }
    return { ...product }; // Retornar copia
  }

  // Crear nuevo producto
  async createProduct(productData) {
    await this.simulateDelay();
    
    const newProduct = {
      id: this.nextId++,
      ...productData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    this.products.push(newProduct);
    this.saveToStorage();
    return { ...newProduct };
  }

  // Actualizar producto
  async updateProduct(id, productData) {
    await this.simulateDelay();
    
    const index = this.products.findIndex(p => p.id === parseInt(id));
    if (index === -1) {
      throw new Error(`Producto con ID ${id} no encontrado`);
    }

    const updatedProduct = {
      ...this.products[index],
      ...productData,
      updatedAt: new Date().toISOString(),
      id: parseInt(id) // Mantener el ID original
    };

    this.products[index] = updatedProduct;
    this.saveToStorage();
    return { ...updatedProduct };
  }

  // Eliminar producto
  async deleteProduct(id) {
    await this.simulateDelay();
    
    const index = this.products.findIndex(p => p.id === parseInt(id));
    if (index === -1) {
      throw new Error(`Producto con ID ${id} no encontrado`);
    }

    const deletedProduct = this.products.splice(index, 1)[0];
    this.saveToStorage();
    return { ...deletedProduct };
  }

  // Buscar productos
  async searchProducts(query) {
    await this.simulateDelay();
    
    const searchTerm = query.toLowerCase();
    return this.products.filter(product => 
      product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm) ||
      product.sku.toLowerCase().includes(searchTerm)
    );
  }

  // Obtener productos por categoría
  async getProductsByCategory(category) {
    await this.simulateDelay();
    return this.products.filter(product => 
      product.category.toLowerCase() === category.toLowerCase()
    );
  }

  // Obtener estadísticas
  async getStats() {
    await this.simulateDelay();
    
    const totalProducts = this.products.length;
    const totalValue = this.products.reduce((sum, product) => 
      sum + (product.price * product.stock), 0
    );
    const lowStock = this.products.filter(product => product.stock <= 5).length;
    const categories = [...new Set(this.products.map(p => p.category))];

    return {
      totalProducts,
      totalValue,
      lowStock,
      categories: categories.length,
      productsByCategory: categories.map(cat => ({
        category: cat,
        count: this.products.filter(p => p.category === cat).length
      }))
    };
  }

  // Generar datos de prueba masivos
  async generateMockData(count = 50) {
    const categories = ['Smartphone', 'Laptop', 'Tablet', 'Audífonos', 'Wearable', 'Accesorio', 'Componente'];
    const brands = ['Apple', 'Samsung', 'Sony', 'LG', 'Dell', 'HP', 'Lenovo', 'Xiaomi'];
    
    for (let i = 0; i < count; i++) {
      const category = categories[Math.floor(Math.random() * categories.length)];
      const brand = brands[Math.floor(Math.random() * brands.length)];
      
      await this.createProduct({
        name: `${brand} ${category} ${Math.floor(Math.random() * 1000)}`,
        category: category,
        price: parseFloat((Math.random() * 2000 + 50).toFixed(2)),
        stock: Math.floor(Math.random() * 100),
        description: `Producto de prueba ${i + 1} - ${brand} ${category}`,
        image: this.getEmojiByCategory(category),
        sku: `MOCK-${category.substring(0, 3).toUpperCase()}-${this.nextId}`
      });
    }
  }

  getEmojiByCategory(category) {
    const emojis = {
      'Smartphone': '📱',
      'Laptop': '💻',
      'Tablet': '📟',
      'Audífonos': '🎧',
      'Wearable': '⌚',
      'Accesorio': '🔌',
      'Componente': '💾'
    };
    return emojis[category] || '📦';
  }

  // Resetear a datos iniciales
  async resetData() {
    await this.simulateDelay();
    localStorage.removeItem('mock_products');
    this.products = this.loadInitialData();
    this.nextId = Math.max(...this.products.map(p => p.id)) + 1;
    return this.products;
  }
}

// Exportar una instancia singleton
export const mockService = new MockService();