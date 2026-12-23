import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const PlaceOrder = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const product = location.state?.product;
  const userEmail = sessionStorage.getItem('userEmail');

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return <h3 style={{ padding: '30px' }}>No product selected. Please choose a product from Home or Shop.</h3>;
  }

  const unitPrice = Number(product.discountedPrice || product.price);
  const totalAmount = unitPrice * quantity;

  const handleOrderSubmit = (e) => {
    e.preventDefault();

    if (!userEmail) {
      alert('Please login first to place your order!');
      navigate('/login');
      return;
    }

    const orderData = {
      userEmail: userEmail,
      customerName: customerName,
      phone: phone,
      address: address,
      productName: product.name,
      productImage: product.image,
      price: product.discountedPrice,
      quantity: quantity,
      totalAmount: totalAmount
    };

    axios.post('https://shop-backend-p1s8.onrender.com/placeOrder', orderData)
      .then(() => {
        alert('Order placed successfully!');
        navigate('/profile');
      });
  };

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', padding: '25px', border: '1px solid #ddd', borderRadius: '8px', background: 'white' }}>
      <h2>Complete Your Order</h2>
      <div style={{ display: 'flex', gap: '15px', alignItems: 'center', margin: '15px 0', paddingBottom: '15px', borderBottom: '1px solid #eee' }}>
        <img src={product.image} alt={product.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '6px' }} />
        <div>
          <h3>{product.name}</h3>
          <p>Price: ₹{unitPrice}</p>
        </div>
      </div>
      <form onSubmit={handleOrderSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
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
          placeholder="Full Delivery Address (House No, Street, City, Pincode)"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          rows="3"
          required
          style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
        />

        <label>
          Quantity:{' '}
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            style={{ width: '60px', padding: '6px' }}
          />
        </label>

        <h3>Total Payable: ₹{totalAmount}</h3>

        <button type="submit" style={{ padding: '12px', background: 'black', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}>
          Confirm Order
        </button>
      </form>
    </div>
  );
};

export default PlaceOrder;
