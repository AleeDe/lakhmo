import React, { useState } from 'react';
import { ProductProvider } from './context/ProductContext';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCatalog from './components/ProductCatalog';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Footer from './components/Footer';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const handleCartOpen = () => setIsCartOpen(true);
  const handleCartClose = () => setIsCartOpen(false);
  
  const handleCheckoutOpen = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };
  
  const handleCheckoutClose = () => setIsCheckoutOpen(false);

  return (
    <ProductProvider>
      <CartProvider>
        <div className="min-h-screen bg-[#1A1A1A] text-[#E0E0E0]">
          <Header onCartOpen={handleCartOpen} />
          <Hero />
          <ProductCatalog />
          <Footer />
          
          {/* Cart Sidebar */}
          <Cart 
            isOpen={isCartOpen} 
            onClose={handleCartClose}
            onCheckout={handleCheckoutOpen}
          />
          
          {/* Checkout Sidebar */}
          <Checkout 
            isOpen={isCheckoutOpen} 
            onClose={handleCheckoutClose}
          />
        </div>
      </CartProvider>
    </ProductProvider>
  );
}

export default App;