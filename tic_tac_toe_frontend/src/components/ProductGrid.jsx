import React from 'react';
import ProductCard from './ProductCard';

/**
 * PUBLIC_INTERFACE
 * ProductGrid
 * Responsive grid of products
 */
export default function ProductGrid({ products, onAdd, onView }) {
  return (
    <section className="container ts-grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onAdd={onAdd} onView={onView} />
      ))}
    </section>
  );
}
