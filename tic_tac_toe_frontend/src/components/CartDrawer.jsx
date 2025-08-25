import React from 'react';
import { useCart } from '../context/CartContext';

/**
 * PUBLIC_INTERFACE
 * CartDrawer
 * A right-side drawer to display cart items and totals.
 */
export default function CartDrawer() {
  const { items, updateQty, removeItem, total, open, closeCart, clearCart } = useCart();

  return (
    <>
      <div className={`ts-drawer ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="ts-drawer-header">
          <h3>Your Cart</h3>
          <button className="icon-btn" onClick={closeCart} aria-label="Close">✕</button>
        </div>
        <div className="ts-drawer-body">
          {items.length === 0 ? (
            <p className="muted">Your cart is empty.</p>
          ) : (
            <ul className="cart-list">
              {items.map((it) => (
                <li key={it.id} className="cart-item">
                  <div className="ci-info">
                    <div className="ci-name">{it.name}</div>
                    <div className="ci-meta">
                      <span>${it.price.toFixed(2)}</span>
                    </div>
                  </div>
                  <div className="ci-actions">
                    <div className="qty">
                      <button className="icon-btn" onClick={() => updateQty(it.id, it.qty - 1)} aria-label="Decrease">−</button>
                      <input
                        className="qty-input"
                        type="number"
                        min="1"
                        value={it.qty}
                        onChange={(e) => updateQty(it.id, parseInt(e.target.value || '1', 10))}
                        aria-label="Quantity"
                      />
                      <button className="icon-btn" onClick={() => updateQty(it.id, it.qty + 1)} aria-label="Increase">+</button>
                    </div>
                    <button className="link danger" onClick={() => removeItem(it.id)}>Remove</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="ts-drawer-footer">
          <div className="total">
            <span>Subtotal</span>
            <strong>${total.toFixed(2)}</strong>
          </div>
          <div className="actions">
            <button className="btn btn-ghost" onClick={clearCart} disabled={items.length === 0}>Clear</button>
            <button className="btn" disabled={items.length === 0}>Checkout</button>
          </div>
        </div>
      </div>
      <div className={`ts-drawer-backdrop ${open ? 'show' : ''}`} onClick={closeCart} />
    </>
  );
}
