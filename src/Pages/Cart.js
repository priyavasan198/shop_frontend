import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Cart = ({ cart, setCart }) => {
  const navigate = useNavigate();
  const userEmail = sessionStorage.getItem('userEmail');

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const totalAmount = cart.reduce((sum, item) => sum + Number(item.discountedPrice || item.price), 0);

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (!userEmail) {
      alert('Please login first to place an order!');
      navigate('/login');
      return;
    }

    const orderData = {
      userEmail: userEmail,
      customerName: customerName,
      phone: phone,
      address: address,
      items: cart,
      totalAmount: totalAmount
    };

    axios.post('http://localhost:5000/placeOrder', orderData)
      .then(() => {
        alert('Order placed successfully!');
        setCart([]);
        navigate('/profile');
      });
  };

  return (
    <div className="home-container">
      <h2>Shopping Bag ({cart.length})</h2>

      {cart.length === 0 ? (
        <p style={{ marginTop: '15px' }}>Your shopping bag is empty.</p>
      ) : (
        <>
          <div className="product-grid">
            {cart.map((item, index) => (
              <div className="product-card" key={index}>
                <img src={item.image} alt={item.name} />
                <h3>{item.name}</h3>
                <p>₹{item.discountedPrice}</p>
                <button onClick={() => removeFromCart(index)} className="delete-btn" style={{ width: '100%' }}>
                  Remove
                </button>
              </div>
            ))}
          </div>

          <form
            onSubmit={handlePlaceOrder}
            style={{ marginTop: '30px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px', maxWidth: '450px', background: 'white', display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            <h3>Delivery Details</h3>
            <input
              type="text"
              placeholder="Full Name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              required
              style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
            <input
              type="tel"
              placeholder="Phone Number (10 digits)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
            <textarea
              placeholder="Delivery Address (House No, Street, City, Pincode)"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows="3"
              required
              style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
            />

            <h3>Total Amount: ₹{totalAmount}</h3>
            <button
              type="submit"
              style={{ padding: '12px', background: 'black', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}
            >
              Place Order
            </button>
          </form>
        </>
      )}
    </div>
  );
};

export default Cart;
