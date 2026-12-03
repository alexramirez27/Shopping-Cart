import { useState, useEffect } from 'react';
import Header from './components/Header/Header.jsx';
import Nav from './components/Nav/Nav.jsx';
import Main from './components/Main/Main.jsx';
import Footer from './components/Footer/Footer.jsx';
import { MAX_CART_SIZE } from './constants.js';
import './App.css';

const CART_KEY = 'shopping-cart:cart';
const THEME_KEY = 'shopping-cart:theme';

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function loadTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === 'dark' || saved === 'light' ? saved : 'light';
  } catch {
    return 'light';
  }
}

function App() {
  const [themeMode, setThemeMode] = useState(loadTheme);
  const [cart, setCart] = useState(loadCart);
  const numItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Do nothing
    }
  }, [cart]);

  useEffect(() => {
    document.documentElement.dataset.theme = themeMode;
    try {
      localStorage.setItem(THEME_KEY, themeMode);
    } catch {
      // Do nothing
    }
  }, [themeMode]);

  const toggleTheme = () => {
    setThemeMode((t) => (t === 'light' ? 'dark' : 'light'));
  };

  const addToCart = (productId, productName, productPrice, imgSrc, quantity) => {
    setCart((prevCart) => {
      const totalQuantity = prevCart.reduce((sum, item) => sum + item.quantity, 0);
      const allowed = Math.min(quantity, MAX_CART_SIZE - totalQuantity);
      if (allowed <= 0)  {
        return prevCart; 
      }

      const isInCart = prevCart.some((item) => item.productId === productId);
      if (isInCart) {
        return prevCart.map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity + allowed } : item
        );
      }
      return [...prevCart, { productId, productName, productPrice, imgSrc, quantity: allowed }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.productId !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.productId === productId ? { ...item, quantity } : item
      )
    );
  };

  return (
    <>
      <Header 
        themeMode={themeMode}
        toggleTheme={toggleTheme}
      />
      <Nav 
        numItems={numItems} 
      />
      <Main 
        cart={cart}
        numItems={numItems}
        addToCart={addToCart}
        removeFromCart={removeFromCart}
        updateQuantity={updateQuantity}
      />
      <Footer />
    </>
  )
}

export default App
