import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Products from './pages/Products';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import { CartProvider } from './store/CartContext';
import './App.css';

const Nav = () => {
    const [user, setUser] = useState(() => {
        try { return JSON.parse(localStorage.getItem('user')); } catch { return null; }
    });
    const navigate = useNavigate();

    useEffect(() => {
        const onStorage = () => {
            try { setUser(JSON.parse(localStorage.getItem('user'))); } catch { setUser(null); }
        };
        window.addEventListener('storage', onStorage);
        return () => window.removeEventListener('storage', onStorage);
    }, []);

    const doLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
        setUser(null);
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <h1>Amul Dairy</h1>
            <ul>
                <li><Link to="/products">Products</Link></li>
                <li><Link to="/cart">Cart</Link></li>
                {user ? (
                    <>
                        <li>Hello, {user.name}</li>
                        <li><button onClick={doLogout} style={{ background: 'transparent', color: '#fff', border: 'none', cursor: 'pointer' }}>Logout</button></li>
                    </>
                ) : (
                    <>
                        <li><Link to="/login">Login</Link></li>
                        <li><Link to="/register">Register</Link></li>
                    </>
                )}
            </ul>
        </nav>
    );
};

function App() {
    return (
        <BrowserRouter>
            <CartProvider>
                <Nav />
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/" element={<Products />} />
                </Routes>
            </CartProvider>
        </BrowserRouter>
    );
}

export default App;
