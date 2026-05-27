import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { mockProducts } from '@/lib/data';
import { Button } from '@/components/ui/Button';

export default function CarritoPage() {
  // Simulación de carrito con 2 productos para maquetación
  const cartItems = [
    { product: mockProducts[0], quantity: 1 },
    { product: mockProducts[2], quantity: 2 },
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const taxes = subtotal * 0.19; // 19% IVA simulado
  const total = subtotal + taxes;

  return (
    <div className="container" style={{ padding: 'var(--space-8) 0 var(--space-16)' }}>
      <h1 style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 700, marginBottom: 'var(--space-8)' }}>
        Tu Carrito de Compras
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--space-8)', alignItems: 'start' }}>
        {/* Usaré un layout responsivo en un contenedor div usando media queries en el css pero aquí usaré flex/grid básico */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          {cartItems.map((item) => (
            <div key={item.product.id} style={{ display: 'flex', gap: 'var(--space-4)', padding: 'var(--space-4)', backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
              <div style={{ position: 'relative', width: '100px', height: '100px', borderRadius: 'var(--radius-md)', overflow: 'hidden', flexShrink: 0 }}>
                <Image src={item.product.imageUrl} alt={item.product.name} fill style={{ objectFit: 'cover' }} />
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 600 }}>{item.product.name}</h3>
                  <p style={{ color: 'var(--color-text-tertiary)', fontSize: 'var(--font-size-sm)' }}>{item.product.category}</p>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                    <button style={{ width: '30px', height: '30px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--color-surface)' }}>-</button>
                    <span>{item.quantity}</span>
                    <button style={{ width: '30px', height: '30px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--color-surface)' }}>+</button>
                  </div>
                  <div style={{ fontWeight: 700, color: 'var(--color-primary)' }}>
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ backgroundColor: 'var(--color-surface)', padding: 'var(--space-6)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', position: 'sticky', top: '90px' }}>
          <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 700, marginBottom: 'var(--space-6)' }}>Resumen del Pedido</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginBottom: 'var(--space-6)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-secondary)' }}>
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-secondary)' }}>
              <span>Impuestos (19%)</span>
              <span>${taxes.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-secondary)' }}>
              <span>Envío</span>
              <span>Calculado en el checkout</span>
            </div>
            <div style={{ borderTop: '1px solid var(--color-border)', margin: 'var(--space-2) 0' }}></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-size-xl)', fontWeight: 700 }}>
              <span>Total</span>
              <span style={{ color: 'var(--color-primary)' }}>${total.toFixed(2)}</span>
            </div>
          </div>

          <Button variant="primary" size="lg" fullWidth>
            Proceder al Pago
          </Button>
          
          <div style={{ textAlign: 'center', marginTop: 'var(--space-4)' }}>
            <Link href="/productos" style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)', textDecoration: 'underline' }}>
              Continuar comprando
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
