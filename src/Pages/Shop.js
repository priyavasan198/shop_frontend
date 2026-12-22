import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Shop = ({ addToCart, addToWishlist, searchQuery }) => {
  const [products, setProducts] = useState([]);
  const userRole = sessionStorage.getItem('userRole');
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:5000/getProducts')
      .then((res) => setProducts(res.data));
  }, []);

  const handleDelete = (id) => {
    axios.delete(`http://localhost:5000/deleteProduct/${id}`)
      .then(() => setProducts(products.filter((item) => item._id !== id)));
  };

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes((searchQuery || '').toLowerCase())
  );

  return (
    <div className="home-container">
      <h2>Shop All Products ({filteredProducts.length})</h2>
      <div className="product-grid">
        {filteredProducts.map((item) => (
          <div className="product-card" key={item._id}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.category}</p>
            <p>₹{item.discountedPrice} <span className="old-price">₹{item.price}</span> ({item.offerPercentage}% OFF)</p>
            <p>⭐ {item.ratings} ({item.ratingsUser} users)</p>
            <p>{item.description}</p>

            {userRole !== 'admin' ? (
              <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                <button
                  onClick={() => addToCart(item)}
                  style={{ flex: 1, background: 'black', color: 'white', padding: '8px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Add to Bag
                </button>
                <button
                  onClick={() => addToWishlist(item)}
                  style={{ padding: '8px 10px', border: '1px solid #ccc', borderRadius: '4px', cursor: 'pointer', background: 'white' }}
                >
                  ♥
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                <button
                  onClick={() => navigate('/add-product', { state: { editProduct: item } })}
                  style={{ flex: 1, padding: '8px', background: '#1976d2', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Update
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(item._id)}
                  style={{ flex: 1, marginTop: 0 }}
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shop;
