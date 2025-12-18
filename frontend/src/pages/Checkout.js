import React, { useContext, useMemo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../store/CartContext';
import { createOrder } from '../services/orderService';
import '../styles/Cart.css';

const Checkout = () => {
    const { cart, clearCart } = useContext(CartContext);
    const navigate = useNavigate();
    const [status, setStatus] = useState('idle'); // idle | paying | success | error
    const [error, setError] = useState('');

    const total = useMemo(
        () => cart.reduce((sum, i) => sum + i.price * i.quantity, 0),
        [cart]
    );

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
        }
    }, [navigate]);

    const payAndPlaceOrder = async () => {
        if (!cart.length) return;
        setStatus('paying');
        setError('');

        // Dummy payment simulation
        await new Promise((r) => setTimeout(r, 1500));

        try {
            const items = cart.map((i) => ({ product_id: i.product_id, quantity: i.quantity }));
            const res = await createOrder(items);
            setStatus('success');
            clearCart();
            // Show success and then navigate to products or orders page
            setTimeout(() => navigate('/products'), 1200);
            return res;
        } catch (e) {
            setStatus('error');
            setError(e.response?.data?.message || 'Failed to create order');
        }
    };

    if (!cart.length) {
        return (
            <div className="cart-container">
                <h2>No items to checkout</h2>
            </div>
        );
    }

    return (
        <div className="cart-container">
            <h2>Checkout</h2>
            <div className="cart-summary-box">
                <div className="cart-total">
                    <span>Payable Total:</span>
                    <span>₹{total.toFixed(2)}</span>
                </div>
                {error && <div className="error">{error}</div>}
                <button className="checkout-btn" disabled={status === 'paying'} onClick={payAndPlaceOrder}>
                    {status === 'paying' ? 'Processing Payment...' : 'Pay & Place Order'}
                </button>
                {status === 'success' && <div className="success">Payment successful! Order placed.</div>}
            </div>
        </div>
    );
};

export default Checkout;
