import { useState } from 'react';
import Header from './components/Header';
import ProductList from './components/ProductList';
import './App.css';

function App() {
  const [cartQuantity, setCartQuantity] = useState(0);

  function handleAddToCart(quantity) {
    setCartQuantity(previousQuantity => previousQuantity + quantity);
  }

  return (
    <>
      <Header cartQuantity={cartQuantity} />
      <main className="home-page">
        <ProductList onAddToCart={handleAddToCart} />
      </main>
    </>
  );
}
export default App;