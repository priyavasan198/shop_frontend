import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import categories from '../data/categories';
import './Home.css';

const Home = ({ addToCart, addToWishlist }) => {
  const [products, setProducts] = useState([]);
  const [selectedGender, setSelectedGender] = useState('All');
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

  const visibleCatalogs = selectedGender === 'All'
    ? categories
    : categories.filter((cat) => cat.gender === selectedGender);

  return (
    <div>
      <div style={{ background: '#111', color: 'white', padding: '45px 30px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '34px', marginBottom: '10px' }}>Welcome to Shopping Zone</h1>
        <p style={{ color: '#ccc', marginBottom: '20px' }}>Explore our curated Men & Women collections</p>
        <button
          onClick={() => navigate('/shop')}
          style={{ padding: '10px 24px', background: 'white', color: 'black', border: 'none', fontWeight: 'bold', cursor: 'pointer', borderRadius: '4px' }}
        >
          Shop All
        </button>
      </div>

      <div className="home-container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
          <h2>Shop by Category</h2>
          <div style={{ display: 'flex', gap: '10px' }}>
            {['All', 'Men', 'Women'].map((gender) => (
              <button
                key={gender}
                onClick={() => setSelectedGender(gender)}
                style={{
                  padding: '8px 18px',
                  background: selectedGender === gender ? 'black' : '#eee',
                  color: selectedGender === gender ? 'white' : 'black',
                  border: 'none',
                  borderRadius: '20px',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}
              >
                {gender}
              </button>
            ))}
          </div>
        </div>

        <div className="category-catalog-grid">
          {visibleCatalogs.map((cat) => (
            <div
              className="catalog-card"
              key={cat.name}
              onClick={() => navigate('/category', { state: { selected: cat.name, gender: cat.gender } })}
            >
              <div className="catalog-img-box">
                <img src={cat.image} alt={cat.name} />
              </div>
              <p className="catalog-title">{cat.name}</p>
            </div>
          ))}
        </div>

        <h2 style={{ marginTop: '50px' }}>Trending Products</h2>
        <div className="product-grid">
          {products.map((item) => (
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
    </div>
  );
};

export default Home;
