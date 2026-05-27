import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { ProductCard } from '@/components/ProductCard';
import { mockProducts } from '@/lib/data';
import styles from './page.module.css';

export default function Home() {
  const featuredProducts = mockProducts.filter(p => p.featured).slice(0, 4);

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={`${styles.heroTitle} animate-fade-in`}>
            Las Mejores Herramientas para tus Proyectos
          </h1>
          <p className={`${styles.heroSubtitle} animate-fade-in`} style={{ animationDelay: '100ms' }}>
            Encuentra todo lo que necesitas en nuestra ferretería online. Calidad, variedad y los mejores precios del mercado.
          </p>
          <div className={`${styles.heroButtons} animate-fade-in`} style={{ animationDelay: '200ms' }}>
            <Link href="/productos">
              <Button size="lg" variant="secondary">Explorar Catálogo</Button>
            </Link>
            <Link href="/contacto">
              <Button size="lg" style={{ backgroundColor: 'transparent', border: '2px solid white' }}>Contáctanos</Button>
            </Link>
          </div>
        </div>
      </section>

      <section className={`${styles.section} container`}>
        <h2 className={styles.sectionTitle}>Productos Destacados</h2>
        <div className={styles.grid}>
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link href="/productos">
            <Button variant="outline" size="lg">Ver Todos los Productos</Button>
          </Link>
        </div>
      </section>

      <section className={`${styles.section} ${styles.features}`}>
        <div className="container">
          <h2 className={styles.sectionTitle}>¿Por qué elegir FerreSoft?</h2>
          <div className={styles.featureGrid}>
            <div>
              <div className={styles.featureIcon}>
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              </div>
              <h3 className={styles.featureTitle}>Calidad Garantizada</h3>
              <p className={styles.featureDesc}>Trabajamos con las mejores marcas para asegurar la durabilidad de tus herramientas.</p>
            </div>
            <div>
              <div className={styles.featureIcon}>
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              </div>
              <h3 className={styles.featureTitle}>Envíos Rápidos</h3>
              <p className={styles.featureDesc}>Despachamos tus pedidos el mismo día para que no detengas tus obras.</p>
            </div>
            <div>
              <div className={styles.featureIcon}>
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
              </div>
              <h3 className={styles.featureTitle}>Soporte Experto</h3>
              <p className={styles.featureDesc}>Nuestro equipo está listo para asesorarte en la compra de la herramienta correcta.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
