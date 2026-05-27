import React from 'react';
import Link from 'next/link';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import styles from './Navbar.module.css';

export const Navbar = () => {
  return (
    <header className={styles.header}>
      <div className="container">
        <nav className={styles.nav}>
          <Link href="/" className={styles.logo}>
            Ferre<span>Soft</span>
          </Link>

          <div className={styles.searchContainer}>
            <Input 
              type="text" 
              placeholder="Buscar productos, herramientas..." 
              style={{ borderRadius: '9999px' }}
            />
          </div>

          <div className={styles.links}>
            <Link href="/" className={styles.link}>Inicio</Link>
            <Link href="/productos" className={styles.link}>Catálogo</Link>
            <Link href="/nosotros" className={styles.link}>Nosotros</Link>
            <Link href="/contacto" className={styles.link}>Contacto</Link>
          </div>

          <div className={styles.actions}>
            <Link href="/auth/login" className="hidden md:block">
              <Button variant="ghost" size="sm">Ingresar</Button>
            </Link>
            <Link href="/carrito" className={styles.cartButton}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              <span className={styles.badge}>0</span>
            </Link>
            <div className={styles.mobileMenuBtn}>
              <Button variant="ghost" size="sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
              </Button>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};
