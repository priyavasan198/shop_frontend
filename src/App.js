// import React, { useState } from 'react';
// import Header from './Header';
// import { Routes, Route } from 'react-router-dom';
// import Home from './Pages/Home';
// import Shop from './Pages/Shop';
// import Category from './Pages/Category';
// import AddProduct from './Pages/AddProduct';
// import Login from './Pages/Login';
// import Profile from './Pages/Profile';
// import Wishlist from './Pages/Wishlist';
// import Cart from './Pages/Cart';

// const App = () => {
//   const [cart, setCart] = useState([]);
//   const [wishlist, setWishlist] = useState([]);
//   const [searchQuery, setSearchQuery] = useState('');

//   const addToCart = (product) => {
//     setCart([...cart, product]);
//     alert(`${product.name} added to Shopping Bag!`);
//   };

//   const addToWishlist = (product) => {
//     if (!wishlist.find((item) => item._id === product._id)) {
//       setWishlist([...wishlist, product]);
//       alert(`${product.name} added to Wishlist!`);
//     } else {
//       alert('Already in Wishlist!');
//     }
//   };

//   return (
//     <>
//       <Header
//         cartCount={cart.length}
//         wishlistCount={wishlist.length}
//         searchQuery={searchQuery}
//         setSearchQuery={setSearchQuery}
//       />
//       <Routes>
//         <Route path="/" element={<Home addToCart={addToCart} addToWishlist={addToWishlist} />} />
//         <Route path="/shop" element={<Shop addToCart={addToCart} addToWishlist={addToWishlist} searchQuery={searchQuery} />} />
//         <Route path="/category" element={<Category addToCart={addToCart} addToWishlist={addToWishlist} />} />
//         <Route path="/add-product" element={<AddProduct />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/profile" element={<Profile />} />
//         <Route path="/wishlist" element={<Wishlist wishlist={wishlist} setWishlist={setWishlist} addToCart={addToCart} />} />
//         <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
//       </Routes>
//     </>
//   );
// };

// export default App;



import React, { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import { Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import Shop from './Pages/Shop';
import Category from './Pages/Category';
import AddProduct from './Pages/AddProduct';
import Login from './Pages/Login';
import Profile from './Pages/Profile';
import Wishlist from './Pages/Wishlist';
import Cart from './Pages/Cart';

const App = () => {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const addToCart = (product) => {
    setCart([...cart, product]);
    alert(`${product.name} added to Shopping Bag!`);
  };

  const addToWishlist = (product) => {
    if (!wishlist.find((item) => item._id === product._id)) {
      setWishlist([...wishlist, product]);
      alert(`${product.name} added to Wishlist!`);
    } else {
      alert('Already in Wishlist!');
    }
  };

  return (
    <>
      <Header
        cartCount={cart.length}
        wishlistCount={wishlist.length}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} addToWishlist={addToWishlist} />} />
        <Route path="/shop" element={<Shop addToCart={addToCart} addToWishlist={addToWishlist} searchQuery={searchQuery} />} />
        <Route path="/category" element={<Category addToCart={addToCart} addToWishlist={addToWishlist} />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/wishlist" element={<Wishlist wishlist={wishlist} setWishlist={setWishlist} addToCart={addToCart} />} />
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
