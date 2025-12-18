import React, { useContext, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../store/CartContext';
import '../styles/Cart.css';

const Cart = () => {
    const { cart, removeItem } = useContext(CartContext);
    const navigate = useNavigate();

    const total = useMemo(
        () => cart.reduce((sum, i) => sum + i.price * i.quantity, 0),
        [cart]
    );

    const goToCheckout = () => navigate('/checkout');

    if (!cart.length) {
        return (
            <div className="cart-container">
                <h2>Your Cart is Empty</h2>
            </div>
        );
    }

    return (
        <div className="cart-container">
            <h2>Your Cart</h2>
            <div className="cart-list">
                {cart.map((item) => (
                    <div key={item.product_id} className="cart-row">
                        <div>
                            <strong>{item.name}</strong>
                            <div>Qty: {item.quantity}</div>
                        </div>
                        <div>₹{(item.price * item.quantity).toFixed(2)}</div>
                        <button onClick={() => removeItem(item.product_id)}>Remove</button>
                    </div>
                ))}
            </div>
            <div className="cart-total">
                <span>Total:</span>
                <span>₹{total.toFixed(2)}</span>
            </div>
            <button className="checkout-btn" onClick={goToCheckout}>Proceed to Checkout</button>
        </div>
    );
};

export default Cart;
