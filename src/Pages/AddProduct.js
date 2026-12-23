import React, { useState } from 'react';
import './AddProduct.css';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';
import categories from '../data/categories';

const AddProduct = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const editProduct = location.state?.editProduct;

  const [Product, setProduct] = useState({
    name: editProduct ? editProduct.name : (sessionStorage.getItem("name") || ""),
    category: editProduct ? editProduct.category : (sessionStorage.getItem("category") || ""),
    price: editProduct ? editProduct.price : (sessionStorage.getItem("price") || ""),
    discountedPrice: editProduct ? editProduct.discountedPrice : (sessionStorage.getItem("discountedPrice") || ""),
    offerPercentage: editProduct ? editProduct.offerPercentage : (sessionStorage.getItem("offerPercentage") || ""),
    ratings: editProduct ? editProduct.ratings : (sessionStorage.getItem("ratings") || ""),
    ratingsUser: editProduct ? editProduct.ratingsUser : (sessionStorage.getItem("ratingsUser") || ""),
    image: editProduct ? editProduct.image : (sessionStorage.getItem("image") || ""),
    description: editProduct ? editProduct.description : (sessionStorage.getItem("description") || ""),
    stock: editProduct ? editProduct.stock : (sessionStorage.getItem("stock") || ""),
  });

  const handleChange = (e) => {
    setProduct({ ...Product, [e.target.name]: e.target.value });
    if (!editProduct) {
      sessionStorage.setItem(e.target.name, e.target.value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editProduct) {
      axios.put(`https://shop-backend-p1s8.onrender.com/updateProduct/${editProduct._id}`, Product)
        .then(() => {
          alert("Product updated successfully!");
          navigate('/');
        });
    } 
    else {
      axios.post("https://shop-backend-p1s8.onrender.com/addProduct", Product)
        .then(() => {
          alert("Product added successfully!");

          const fields = [
            "name", "category", "price", "discountedPrice",
            "offerPercentage", "ratings", "ratingsUser",
            "image", "description", "stock"
          ];
          fields.forEach((field) => sessionStorage.removeItem(field));

          setProduct({
            name: "",
            category: "",
            price: "",
            discountedPrice: "",
            offerPercentage: "",
            ratings: "",
            ratingsUser: "",
            image: "",
            description: "",
            stock: "",
          });

          navigate('/');
        });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>
        {editProduct ? 'Update Product' : 'Add New Product'}</h2>
  <div className="textField">
      <TextField onChange={handleChange} name="name" value={Product.name} label="Product Name" required />
    <TextField select onChange={handleChange} name="category" value={Product.category} label="Category" required>
          {categories.map((cat) => (
            <MenuItem key={cat.name} value={cat.name}>
              {cat.name} ({cat.gender})
            </MenuItem>
          ))}
        </TextField>
         <TextField onChange={handleChange} name="price" value={Product.price} label="Price" />
        <TextField onChange={handleChange} name="discountedPrice" value={Product.discountedPrice} label="Discounted Price" />
        <TextField onChange={handleChange} name="offerPercentage" value={Product.offerPercentage} label="Offer Percentage" />
        <TextField onChange={handleChange} name="ratings" value={Product.ratings} label="Ratings" />
        <TextField onChange={handleChange} name="ratingsUser" value={Product.ratingsUser} label="Ratings Users" />
        <TextField onChange={handleChange} name="image" value={Product.image} label="Image URL" />
        <TextField onChange={handleChange} name="description" value={Product.description} label="Description" />
        <TextField onChange={handleChange} name="stock" value={Product.stock} label="Stock" />
      </div>
  <div className="buttonTextField">
        <Button type="submit" variant="contained">
          {editProduct ? 'Update Product' : 'Add Product'}
        </Button>
      </div>
    </form>
  );
};
export default AddProduct;
