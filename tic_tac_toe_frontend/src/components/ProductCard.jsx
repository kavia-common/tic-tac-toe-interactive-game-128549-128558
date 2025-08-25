import React from 'react';
import TableIcon from './TableIcon';

/**
 * PUBLIC_INTERFACE
 * ProductCard
 * Shows a single product with CTA buttons.
 */
export default function ProductCard({ product, onAdd, onView }) {
  const { name, price, rating, tags } = product;
  return (
    <div className="ts-card">
      <div className="ts-card-media">
        {/* Placeholder visual using icon */}
        <div className="ts-card-art">
          <TableIcon size={40} />
        </div>
      </div>
      <div className="ts-card-body">
        <h3 className="ts-card-title">{name}</h3>
        <div className="ts-card-sub">
          <span className="price">${price.toFixed(2)}</span>
          <span className="rating">⭐ {rating.toFixed(1)}</span>
        </div>
        <div className="tags">
          {tags?.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
      </div>
      <div className="ts-card-actions">
        <button className="btn" onClick={() => onAdd(product)}>Add to cart</button>
        <button className="btn btn-ghost" onClick={() => onView(product)}>Quick view</button>
      </div>
    </div>
  );
}
