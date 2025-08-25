import React, { useState, useEffect, useCallback } from 'react';
import './App.css';
import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import { CartProvider, useCart } from './context/CartContext';
import { products } from './data/products';
import TableIcon from './components/TableIcon';

// PUBLIC_INTERFACE
function AppShell() {
  const [theme, setTheme] = useState('light');
  const [active, setActive] = useState(null);
  const { addItem } = useCart();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // PUBLIC_INTERFACE
  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  }, []);

  const onView = useCallback((p) => setActive(p), []);
  const onClose = useCallback(() => setActive(null), []);
  const onAdd = useCallback((p) => addItem(p), [addItem]);

  return (
    <div className="App">
      <button
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      >
        {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
      </button>

      <Header />

      <main>
        <section className="hero">
          <div className="container hero-inner">
            <div className="hero-text">
              <h1>Find your perfect table</h1>
              <p className="lead">
                Explore our curated selection of minimalist desks and designer tables built for modern living.
              </p>
              <div className="hero-actions">
                <a href="#shop" className="btn">Shop tables</a>
                <a href="#about" className="btn btn-ghost">Learn more</a>
              </div>
            </div>
            <div className="hero-art">
              <div className="hero-icon">
                <TableIcon size={96} />
              </div>
            </div>
          </div>
        </section>

        <section id="shop" className="section">
          <div className="container section-header">
            <h2>Featured Tables</h2>
            <p className="muted">Handpicked designs with quality materials.</p>
          </div>
          <ProductGrid products={products} onAdd={onAdd} onView={onView} />
        </section>
      </main>

      <ProductModal product={active} onClose={onClose} onAdd={onAdd} />
      <CartDrawer />

      <footer className="footer">
        <div className="container">
          <span className="muted">© {new Date().getFullYear()} TableShop — Built with ❤️</span>
        </div>
      </footer>
    </div>
  );
}

// PUBLIC_INTERFACE
function App() {
  /**
   * Root component wrapping providers to keep entry clear.
   */
  return (
    <CartProvider>
      <AppShell />
    </CartProvider>
  );
}

export default App;
