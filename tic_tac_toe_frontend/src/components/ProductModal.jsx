import React, { useEffect } from 'react';
import TableIcon from './TableIcon';

/**
 * PUBLIC_INTERFACE
 * ProductModal
 * Simple centered modal with product information.
 */
export default function ProductModal({ product, onClose, onAdd }) {
  useEffect(() => {
    function handler(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  if (!product) return null;

  return (
    <div className="ts-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="ts-modal" onClick={(e) => e.stopPropagation()}>
        <div className="ts-modal-header">
          <h3>{product.name}</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="ts-modal-body">
          <div className="ts-modal-media">
            <TableIcon size={64} />
          </div>
          <div className="ts-modal-info">
            <p className="lead">${product.price.toFixed(2)} · ⭐ {product.rating.toFixed(1)}</p>
            <p className="desc">{product.description}</p>
            <div className="tags">
              {product.tags?.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="ts-modal-actions">
          <button className="btn" onClick={() => onAdd(product)}>Add to cart</button>
          <button className="btn btn-ghost" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
