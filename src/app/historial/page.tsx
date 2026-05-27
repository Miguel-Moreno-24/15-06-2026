import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function HistorialPage() {
  // Simulando historial de compras
  const orders = [
    { id: 'ORD-2026-001', date: '2026-05-10', total: 299.98, status: 'Completado', items: 3 },
    { id: 'ORD-2026-002', date: '2026-05-12', total: 45.00, status: 'En camino', items: 1 },
    { id: 'ORD-2026-003', date: '2026-05-14', total: 120.50, status: 'Procesando', items: 2 },
  ];

  return (
    <div className="container" style={{ padding: 'var(--space-8) 0 var(--space-16)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-8)' }}>
        <h1 style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 700 }}>Mi Historial de Compras</h1>
        <Link href="/productos">
          <Button variant="outline">Nueva Compra</Button>
        </Link>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 'var(--space-12)', backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)' }}>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>No tienes compras registradas aún.</p>
            <Link href="/productos">
              <Button variant="primary">Ir al Catálogo</Button>
            </Link>
          </div>
        ) : (
          <div style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--color-surface-hover)', borderBottom: '1px solid var(--color-border)' }}>
                  <th style={{ padding: 'var(--space-4)', fontWeight: 600 }}>ID Pedido</th>
                  <th style={{ padding: 'var(--space-4)', fontWeight: 600 }}>Fecha</th>
                  <th style={{ padding: 'var(--space-4)', fontWeight: 600 }}>Artículos</th>
                  <th style={{ padding: 'var(--space-4)', fontWeight: 600 }}>Total</th>
                  <th style={{ padding: 'var(--space-4)', fontWeight: 600 }}>Estado</th>
                  <th style={{ padding: 'var(--space-4)', fontWeight: 600, textAlign: 'right' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td style={{ padding: 'var(--space-4)', fontWeight: 500 }}>{order.id}</td>
                    <td style={{ padding: 'var(--space-4)', color: 'var(--color-text-secondary)' }}>{order.date}</td>
                    <td style={{ padding: 'var(--space-4)' }}>{order.items}</td>
                    <td style={{ padding: 'var(--space-4)', fontWeight: 600 }}>${order.total.toFixed(2)}</td>
                    <td style={{ padding: 'var(--space-4)' }}>
                      <span style={{ 
                        padding: '2px 8px', 
                        borderRadius: 'var(--radius-full)', 
                        fontSize: 'var(--font-size-xs)', 
                        fontWeight: 600,
                        backgroundColor: order.status === 'Completado' ? 'rgba(34, 197, 94, 0.1)' : order.status === 'En camino' ? 'rgba(59, 130, 246, 0.1)' : 'rgba(249, 115, 22, 0.1)',
                        color: order.status === 'Completado' ? 'var(--color-success)' : order.status === 'En camino' ? 'var(--color-primary-light)' : 'var(--color-secondary)'
                      }}>
                        {order.status}
                      </span>
                    </td>
                    <td style={{ padding: 'var(--space-4)', textAlign: 'right' }}>
                      <Button variant="ghost" size="sm">Ver Detalles</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
