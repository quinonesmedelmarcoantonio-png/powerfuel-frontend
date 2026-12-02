import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('powerfuel_cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('powerfuel_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (producto, cantidadAgregar = 1) => {
    const cant = Number(cantidadAgregar) || 1;
    setCart((prev) => {
      const existe = prev.find((item) => item.id_producto === producto.id_producto);
      if (existe) {
        return prev.map((item) =>
          item.id_producto === producto.id_producto
            ? { ...item, cantidad: (Number(item.cantidad) || 1) + cant }
            : item
        );
      }
      return [...prev, { ...producto, cantidad: cant }];
    });
  };

  const decreaseQuantity = (id_producto) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id_producto === id_producto
            ? { ...item, cantidad: (Number(item.cantidad) || 1) - 1 }
            : item
        )
        .filter((item) => item.cantidad > 0)
    );
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('powerfuel_cart');
  };

  const totalItems = cart.reduce((acc, prod) => acc + (Number(prod.cantidad) || 1), 0);
  const total = cart.reduce((acc, prod) => acc + Number(prod.precio || 0) * (Number(prod.cantidad) || 1), 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, decreaseQuantity, clearCart, totalItems, total }}>
      {children}
    </CartContext.Provider>
  );
};
