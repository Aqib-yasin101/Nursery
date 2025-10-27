import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from '../features/CartSlice';
import { plants } from '../data/plants';
import './ProductPage.css';

const ProductPage = () => {
  const dispatch = useDispatch();
  const [addedToCart, setAddedToCart] = useState({});
  
  const categories = [...new Set(plants.map(plant => plant.category))];

  const handleAddToCart = (product) => {
    dispatch(addItem(product)); // Dispatch the action to add the product to the cart (Redux action)
    setAddedToCart((prevState) => ({ // Update the local state to reflect that the product has been added
      ...prevState, // Spread the previous state to retain existing entries
      [product.name]: true, // Set the current product's name as a key with value 'true' to mark it as added
    }));
  };

  return (
    <div className="product-page">
      <main className="product-main">
        <h2 className="page-title">Our Plant Collection</h2>
        
        {categories.map(category => (
          <section key={category} className="category-section">
            <h3 className="category-title">{category}</h3>
            <div className="plants-grid">
              {plants
                .filter(plant => plant.category === category)
                .map(plant => (
                  <div key={plant.id} className="plant-card">
                    <img 
                      src={plant.image} 
                      alt={plant.name}
                      className="plant-image"
                    />
                    <div className="plant-info">
                      <h4 className="plant-name">{plant.name}</h4>
                      <p className="plant-description">{plant.description}</p>
                      <div className="plant-price">${plant.price}</div>
                      <button 
                        className="add-to-cart-btn"
                        onClick={() => handleAddToCart(plant)}
                        disabled={addedToCart[plant.name]}
                      >
                        {addedToCart[plant.name] ? 'Added to Cart ✓' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
};

export default ProductPage;