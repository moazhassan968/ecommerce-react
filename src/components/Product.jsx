
import { useState } from 'react';
import './Product.css';

function Product({
  image,
  name,
  rating,
  ratingCount,
  price,
  onAddToCart
}) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="product-container">

      <div className="product-image-container">
        <img className="product-image" src={image} alt={name} />
      </div>

      <div className="product-name">
        {name}
      </div>

      <div className="product-rating-container">
        <img
          className="product-rating-stars"
          src={rating}
          alt="Product rating"
        />

        <div className="product-rating-count">
          {ratingCount}
        </div>
      </div>

      <div className="product-price">
        ${price}
      </div>

      <div className="product-quantity-container">
        <select
          value={quantity}
          onChange={(event) => setQuantity(Number(event.target.value))}
        >
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => (
            <option key={number} value={number}>
              {number}
            </option>
          ))}
        </select>
      </div>

      <div className="product-spacer"></div>

      <button
        className="add-to-cart-button"
        onClick={() => onAddToCart(quantity)}
      >
        Add to Cart
      </button>

    </div>
  );
}

export default Product;
