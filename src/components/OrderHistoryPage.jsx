import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './OrderHistoryPage.css';

function OrderHistoryPage() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const token = localStorage.getItem('jwtToken');
    const username = localStorage.getItem('username');
    const userRole = localStorage.getItem('userRole');

    useEffect(() => {
        if (!token) {
            navigate('/login');
            return;
        }

        const fetchOrders = async () => {
            try {
                const response = await fetch('http://localhost:8080/api/orders', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });

                if (response.status === 401) {
                    localStorage.clear();
                    navigate('/login');
                    return;
                }

                const data = await response.json();
                setOrders(data);
            } catch (error) {
                console.error("Error fetching orders:", error);
            }
            setLoading(false);
        };

        fetchOrders();
    }, [token, navigate]);

    const formatItems = (orderItems) => {
        if (!orderItems) return "N/A";
        return orderItems.map(item => item.bookTitle).join(', ');
    };

    return (
        <div className="order-history-container">
            <div className="gradient-bg"></div>

            <div className="content">
                <h2 className="header">📚 Order History for {username}</h2>

                <div className="back-link">
                    {userRole === 'ROLE_ADMIN' ? (
                        <Link to="/admin">← Back to Admin Panel</Link>
                    ) : (
                        <Link to="/home">← Back to Store</Link>
                    )}
                </div>

                {loading ? (
                    <p className="no-orders">Loading your orders...</p>
                ) : orders.length === 0 ? (
                    <p className="no-orders">You have no orders yet.</p>
                ) : (
                    <div className="table-container">
                        <table className="order-table">
                            <thead>
                                <tr>
                                    <th>Order ID</th>
                                    <th>Date</th>
                                    <th>Items Ordered</th>
                                    <th>Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map(order => (
                                    <tr key={order.id}>
                                        <td>#{order.id}</td>
                                        <td>
                                            {new Date(order.orderDate).toLocaleDateString()} <br />
                                            <span className="order-time">{new Date(order.orderDate).toLocaleTimeString()}</span>
                                        </td>
                                        <td className="order-items">{formatItems(order.orderItems)}</td>
                                        <td className="total">₹{order.totalPrice.toFixed(2)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

export default OrderHistoryPage;
