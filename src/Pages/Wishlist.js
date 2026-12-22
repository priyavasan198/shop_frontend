import React from 'react';
import './Home.css';

const Wishlist = ({ wishlist, setWishlist, addToCart }) => {
  const removeFromWishlist = (id) => {
    setWishlist(wishlist.filter((item) => item._id !== id));
  };

  return (
    <div className="home-container">
      <h2>My Wishlist ({wishlist.length})</h2>
      {wishlist.length === 0 ? (
        <p style={{ marginTop: '15px' }}>No items in your wishlist.</p>
      ) : (
        <div className="product-grid">
          {wishlist.map((item) => (
            <div className="product-card" key={item._id}>
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p>₹{item.discountedPrice}</p>
              <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                <button
                  onClick={() => { addToCart(item); removeFromWishlist(item._id); }}
                  style={{ flex: 1, background: 'black', color: 'white', padding: '8px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Move to Bag
                </button>
                <button
                  onClick={() => removeFromWishlist(item._id)}
                  style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
