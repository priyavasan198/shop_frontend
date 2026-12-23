import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const [orders, setOrders] = useState([]);
  const userEmail = sessionStorage.getItem('userEmail');
  const userRole = sessionStorage.getItem('userRole');
  const navigate = useNavigate();

  useEffect(() => {
    if (userEmail) {
      axios.get(`https://shop-backend-p1s8.onrender.com/getOrders/${userEmail}`)
        .then((res) => setOrders(res.data));
    }
  }, [userEmail]);

  const handleLogout = () => {
    sessionStorage.clear();
    navigate('/login');
    window.location.reload();
  };

  const handleCancelOrder = (orderId) => {
    axios.delete(`https://shop-backend-p1s8.onrender.com/cancelOrder/${orderId}`)
      .then(() => {
        alert('Order cancelled successfully!');
        setOrders(orders.filter((order) => order._id !== orderId));
      });
  };

  return (
    <div style={{ padding: '30px' }}>
      <h2>User Profile</h2>
      <p><strong>Email:</strong> {userEmail}</p>
      <p><strong>Role:</strong> {userRole}</p>

      <button
        onClick={handleLogout}
        style={{ marginTop: '10px', padding: '8px 16px', background: 'crimson', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
      >
        Logout
      </button>

      {userRole !== 'admin' && (
        <div style={{ marginTop: '30px' }}>
          <h3>My Orders ({orders.length})</h3>
          {orders.length === 0 ? (
            <p style={{ marginTop: '10px' }}>No orders placed yet.</p>
          ) : (
            orders.map((order) => (
              <div
                key={order._id}
                style={{ border: '1px solid #ddd', padding: '15px', marginTop: '12px', borderRadius: '6px', maxWidth: '500px', background: 'white' }}
              >
                <p><strong>Items:</strong> {order.items.map((i) => i.name).join(', ')}</p>
                <p><strong>Total Paid:</strong> ₹{order.totalAmount}</p>
                <p><strong>Customer Name:</strong> {order.customerName}</p>
                <p><strong>Phone:</strong> {order.phone}</p>
                <p><strong>Delivery Address:</strong> {order.address}</p>
                <p><strong>Status:</strong> {order.status} | <strong>Date:</strong> {order.date}</p>

                <button
                  onClick={() => handleCancelOrder(order._id)}
                  style={{ marginTop: '10px', padding: '6px 14px', background: 'crimson', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Cancel Order
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Profile;
