import React from 'react';
import './Header.css';
import { FiSearch, FiUser, FiHeart, FiShoppingBag } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';

const Header = ({ cartCount, wishlistCount, searchQuery, setSearchQuery }) => {
  const userRole = sessionStorage.getItem('userRole');
  const userEmail = sessionStorage.getItem('userEmail');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    navigate('/shop');
  };

  return (
    <>
      <div className="scroll-container"> 
        <marquee>Free shipping. Easy Exchange Available. </marquee>
      </div>

      <div className="header-container">
        <div className="logo">
          <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold', fontSize: '20px' }}>
            SHOPPING ZONE
          </Link>
        </div>

        <div className="menu">
          <Link to="/">HOME</Link>
          <Link to="/shop">SHOP</Link>
          <Link to="/category">CATEGORY</Link>
        </div>

        <div className="icons">
          {userRole === 'admin' ? (
            <>
              <Link to="/add-product" style={{ color: 'white', textDecoration: 'none', fontSize: '28px', fontWeight: 900 }}>
                +
              </Link>
              <Link to="/profile" style={{ color: 'white', display: 'flex', alignItems: 'center' }}>
                <FiUser />
              </Link>
            </>
          ) : (
            <>
              <div style={{ display: 'flex', alignItems: 'center', background: 'white', padding: '5px 12px', borderRadius: '20px' }}>
                <FiSearch color="black" size={18} />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={handleSearch}
                  style={{ border: 'none', outline: 'none', marginLeft: '6px', fontSize: '14px' }}
                />
              </div>

              <Link to={userEmail ? '/profile' : '/login'} style={{ color: 'white', display: 'flex', alignItems: 'center' }}>
                <FiUser />
              </Link>

              <Link to="/wishlist" style={{ color: 'white', display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
                <FiHeart />
                {wishlistCount > 0 && <span style={{ fontSize: '13px', marginLeft: '4px' }}>{wishlistCount}</span>}
              </Link>

              <Link to="/cart" style={{ color: 'white', display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
                <FiShoppingBag />
                {cartCount > 0 && <span style={{ fontSize: '13px', marginLeft: '4px' }}>{cartCount}</span>}
              </Link>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Header;
