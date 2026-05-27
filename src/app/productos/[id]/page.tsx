import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { mockProducts } from '@/lib/data';
import { Button } from '@/components/ui/Button';
import styles from './page.module.css';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = mockProducts.find(p => p.id === params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.breadcrumb}>
        <Link href="/" className={styles.breadcrumbLink}>Inicio</Link>
        {' > '}
        <Link href="/productos" className={styles.breadcrumbLink}>Productos</Link>
        {' > '}
        <span>{product.name}</span>
      </div>

      <div className={styles.grid}>
        <div className={styles.imageContainer}>
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className={styles.image}
            priority
          />
        </div>

        <div className={styles.info}>
          <span className={styles.category}>{product.category}</span>
          <h1 className={styles.title}>{product.name}</h1>
          <div className={styles.price}>${product.price.toFixed(2)}</div>
          
          <p className={styles.description}>
            {product.description}
          </p>

          <div className={styles.actions}>
            <div className={styles.quantity}>
              <button className={styles.quantityBtn}>-</button>
              <span className={styles.quantityValue}>1</span>
              <button className={styles.quantityBtn}>+</button>
            </div>
            
            <p className={styles.stock}>Disponibles: {product.stock} unidades</p>
            
            <Button size="lg" fullWidth variant="primary">
              Agregar al Carrito
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
