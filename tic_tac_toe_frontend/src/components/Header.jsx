import React from 'react';
import TableIcon from './TableIcon';
import { useCart } from '../context/CartContext';

/**
 * PUBLIC_INTERFACE
 * Header
 * App header with brand and cart button
 */
export default function Header() {
  const { items, toggleOpen } = useCart();
  const count = items.reduce((sum, it) => sum + it.qty, 0);

  return (
    <header className="ts-header">
      <div className="container ts-header-inner">
        <div className="ts-brand">
          <div className="ts-brand-icon">
            <TableIcon size={28} />
          </div>
          <div className="ts-brand-text">
            <strong>TableShop</strong>
            <span className="muted">Modern desks & tables</span>
          </div>
        </div>

        <nav className="ts-nav">
          <button className="btn btn-ghost" onClick={toggleOpen} aria-label="Open cart">
            <span role="img" aria-label="cart">🛒</span>
            <span className="badge">{count}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
