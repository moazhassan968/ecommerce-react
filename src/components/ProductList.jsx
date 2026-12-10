
import Product from './Product';
import './ProductList.css';

const products = [
  {
    id: 1,
    image: '/images/products/athletic-cotton-socks-6-pairs.jpg',
    name: 'Black and Gray Athletic Cotton Socks - 6 Pairs',
    rating: '/images/ratings/rating-45.png',
    ratingCount: 87,
    price: '10.90'
  },
  {
    id: 2,
    image: '/images/products/intermediate-composite-basketball.jpg',
    name: 'Intermediate Size Basketball',
    rating: '/images/ratings/rating-40.png',
    ratingCount: 127,
    price: '20.95'
  },
  {
    id: 3,
    image: '/images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg',
    name: 'Adults Plain Cotton T-Shirt - 2 Pack',
    rating: '/images/ratings/rating-45.png',
    ratingCount: 56,
    price: '7.99'
  }
];

function ProductList({ onAddToCart }) {
  return (
    <div className="products-grid">
      {products.map((product) => (
        <Product
          key={product.id}
          image={product.image}
          name={product.name}
          rating={product.rating}
          ratingCount={product.ratingCount}
          price={product.price}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}

export default ProductList;
