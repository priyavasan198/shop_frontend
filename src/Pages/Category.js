import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';
import categories from '../data/categories';
import './Home.css';

const Category = ({ addToCart, addToWishlist }) => {
  const [products, setProducts] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedGender, setSelectedGender] = useState(location.state?.gender || 'All');
  const [selectedCategory, setSelectedCategory] = useState(location.state?.selected || 'All');
  const userRole = sessionStorage.getItem('userRole');

  useEffect(() => {
    axios.get('https://shop-backend-p1s8.onrender.com/getProducts')
      .then((res) => setProducts(res.data));
  }, []);

  useEffect(() => {
    if (location.state?.selected) {
      setSelectedCategory(location.state.selected);
    }
    if (location.state?.gender) {
      setSelectedGender(location.state.gender);
    }
  }, [location.state]);

  const handleDelete = (id) => {
    axios.delete(`https://shop-backend-p1s8.onrender.com/deleteProduct/${id}`)
      .then(() => setProducts(products.filter((item) => item._id !== id)));
  };

  const visibleCatalogs = selectedGender === 'All'
    ? categories
    : categories.filter((cat) => cat.gender === selectedGender);

  const displayedProducts = selectedCategory === 'All'
    ? products.filter((item) => visibleCatalogs.some((cat) => cat.name === item.category))
    : products.filter((item) => item.category === selectedCategory);

  return (
    <div className="home-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>Browse Catalogs</h2>
        <div style={{ display: 'flex', gap: '10px' }}>
          {['All', 'Men', 'Women'].map((gender) => (
            <button
              key={gender}
              onClick={() => {
                setSelectedGender(gender);
                setSelectedCategory('All');
              }}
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
            className={`catalog-card ${selectedCategory === cat.name ? 'active-catalog' : ''}`}
            key={cat.name}
            onClick={() => setSelectedCategory(cat.name)}
          >
            <div className="catalog-img-box">
              <img src={cat.image} alt={cat.name} />
            </div>
            <p className="catalog-title">{cat.name}</p>
          </div>
        ))}
      </div>

      <h2 style={{ marginTop: '40px' }}>
        {selectedCategory === 'All' ? `${selectedGender} Products (${displayedProducts.length})` : `${selectedCategory} (${displayedProducts.length})`}
      </h2>

      {displayedProducts.length === 0 ? (
        <p style={{ marginTop: '15px' }}>No products added under this selection yet.</p>
      ) : (
        <div className="product-grid">
          {displayedProducts.map((item) => (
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
      )}
    </div>
  );
};

export default Category;
