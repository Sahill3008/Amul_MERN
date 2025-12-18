import api from '../api';

export const createOrder = async (items) => {
    const response = await api.post('/orders', { items });
    return response.data;
};

export const getUserOrders = async () => {
    const response = await api.get('/orders');
    return response.data;
};

export const getOrderDetails = async (orderId) => {
    const response = await api.get(`/orders/${orderId}`);
    return response.data;
};
