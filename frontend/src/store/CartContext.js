import React, { createContext, useEffect, useState } from 'react';

export const CartContext = createContext({
    cart: [],
    addItem: () => { },
    removeItem: () => { },
    clearCart: () => { },
});

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(() => {
        try {
            const saved = localStorage.getItem('cart');
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

    const addItem = ({ product_id, name, price }) => {
        setCart((prev) => {
            const existing = prev.find((i) => i.product_id === product_id);
            if (existing) {
                return prev.map((i) =>
                    i.product_id === product_id ? { ...i, quantity: i.quantity + 1 } : i
                );
            }
            return [...prev, { product_id, name, price, quantity: 1 }];
        });
    };

    const removeItem = (product_id) => {
        setCart((prev) => prev.filter((i) => i.product_id !== product_id));
    };

    const clearCart = () => setCart([]);

    return (
        <CartContext.Provider value={{ cart, addItem, removeItem, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};
