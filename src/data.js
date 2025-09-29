export const initialProducts = [
  {
    id: 1,
    name: "iPhone 14 Pro",
    category: "Smartphone",
    price: 999.99,
    stock: 25,
    description: "Último modelo de iPhone con Dynamic Island"
  },
  {
    id: 2,
    name: "Samsung Galaxy S23",
    category: "Smartphone",
    price: 849.99,
    stock: 30,
    description: "Flagship de Samsung con cámara de 200MP"
  },
  {
    id: 3,
    name: "MacBook Air M2",
    category: "Laptop",
    price: 1199.99,
    stock: 15,
    description: "Laptop ultradelgada con chip M2"
  },
  {
    id: 4,
    name: "Sony WH-1000XM5",
    category: "Audífonos",
    price: 399.99,
    stock: 40,
    description: "Audífonos noise cancelling premium"
  }
];

let nextId = 5;
export const generateId = () => nextId++;