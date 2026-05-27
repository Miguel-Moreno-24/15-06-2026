import React from 'react';
import { ProductCard } from '@/components/ProductCard';
import { mockProducts, categories } from '@/lib/data';
import styles from './page.module.css';

export default function ProductosPage() {
  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>Catálogo de Productos</h1>
        
        <div className={styles.filters}>
          <select className={styles.filterSelect}>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
          <select className={styles.filterSelect}>
            <option value="relevancia">Ordenar por Relevancia</option>
            <option value="precio-menor">Precio: Menor a Mayor</option>
            <option value="precio-mayor">Precio: Mayor a Menor</option>
          </select>
        </div>
      </div>

      <div className={styles.grid}>
        {mockProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
