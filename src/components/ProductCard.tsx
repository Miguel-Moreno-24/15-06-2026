import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types';
import { Button } from './ui/Button';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className={styles.card}>
      <Link href={`/productos/${product.id}`} className={styles.imageContainer}>
        {product.featured && <span className={styles.badge}>Destacado</span>}
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={styles.image}
        />
      </Link>
      <div className={styles.content}>
        <span className={styles.category}>{product.category}</span>
        <Link href={`/productos/${product.id}`}>
          <h3 className={styles.title}>{product.name}</h3>
        </Link>
        <span className={styles.price}>${product.price.toFixed(2)}</span>
        <div className={styles.footer}>
          <Button fullWidth variant="primary">
            Agregar al Carrito
          </Button>
        </div>
      </div>
    </div>
  );
};
