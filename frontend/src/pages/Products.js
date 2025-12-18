import React, { useState, useEffect, useContext } from 'react';
import { getAllProducts } from '../services/productService';
import { CartContext } from '../store/CartContext';
import '../styles/Products.css';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [error, setError] = useState('');
    const { cart, addItem, removeItem } = useContext(CartContext);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const data = await getAllProducts();
            setProducts(data.products);
        } catch (err) {
            setError('Error fetching products');
        }
    };

    const addToCart = (product) => {
        addItem({ product_id: product.id, name: product.name, price: product.price });
    };

    const removeFromCart = (productId) => {
        removeItem(productId);
    };

    return (
        <div className="products-container">
            <h2>Amul Dairy Products</h2>
            {error && <p className="error">{error}</p>}
            <div className="products-grid">
                {products.map(product => (
                    <div key={product.id} className="product-card">
                        <h3>{product.name}</h3>
                        <p>{product.description}</p>
                        <p className="price">₹{product.price}</p>
                        <p className="stock">Stock: {product.stock}</p>
                        <button onClick={() => addToCart(product)}>Add to Cart</button>
                    </div>
                ))}
            </div>
            <div className="cart-summary">
                <h3>Cart ({cart.length})</h3>
                {cart.map(item => (
                    <div key={item.product_id} className="cart-item">
                        <span>{item.name} x {item.quantity}</span>
                        <button onClick={() => removeFromCart(item.product_id)}>Remove</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Products;
