import React from 'react';
import Link from 'next/link';

export default function AdminDashboardPage() {
  return (
    <div className="container" style={{ padding: 'var(--space-8) 0 var(--space-16)' }}>
      <h1 style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 700, marginBottom: 'var(--space-8)' }}>
        Panel de Administración
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--space-6)', marginBottom: 'var(--space-12)' }}>
        <div style={{ backgroundColor: 'var(--color-surface)', padding: 'var(--space-6)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', borderLeft: '4px solid var(--color-primary)' }}>
          <h3 style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)', textTransform: 'uppercase', marginBottom: 'var(--space-2)' }}>Ventas del Mes</h3>
          <p style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 800, color: 'var(--color-text-primary)' }}>$12,450.00</p>
          <span style={{ color: 'var(--color-success)', fontSize: 'var(--font-size-sm)' }}>+15% vs mes anterior</span>
        </div>
        <div style={{ backgroundColor: 'var(--color-surface)', padding: 'var(--space-6)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', borderLeft: '4px solid var(--color-secondary)' }}>
          <h3 style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)', textTransform: 'uppercase', marginBottom: 'var(--space-2)' }}>Pedidos Pendientes</h3>
          <p style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 800, color: 'var(--color-text-primary)' }}>24</p>
          <span style={{ color: 'var(--color-text-tertiary)', fontSize: 'var(--font-size-sm)' }}>Requieren atención</span>
        </div>
        <div style={{ backgroundColor: 'var(--color-surface)', padding: 'var(--space-6)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', borderLeft: '4px solid var(--color-success)' }}>
          <h3 style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)', textTransform: 'uppercase', marginBottom: 'var(--space-2)' }}>Usuarios Activos</h3>
          <p style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 800, color: 'var(--color-text-primary)' }}>1,250</p>
          <span style={{ color: 'var(--color-success)', fontSize: 'var(--font-size-sm)' }}>+42 nuevos esta semana</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--space-8)' }}>
        <div style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', overflow: 'hidden' }}>
          <div style={{ padding: 'var(--space-4) var(--space-6)', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 600 }}>Gestión Rápida</h2>
          </div>
          <div style={{ padding: 'var(--space-6)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-4)' }}>
            <Link href="/admin/productos" style={{ display: 'block', padding: 'var(--space-4)', backgroundColor: 'var(--color-surface-hover)', borderRadius: 'var(--radius-md)', textAlign: 'center', fontWeight: 500, transition: 'all var(--transition-fast)' }}>
              Gestionar Productos
            </Link>
            <Link href="/admin/pedidos" style={{ display: 'block', padding: 'var(--space-4)', backgroundColor: 'var(--color-surface-hover)', borderRadius: 'var(--radius-md)', textAlign: 'center', fontWeight: 500, transition: 'all var(--transition-fast)' }}>
              Gestionar Pedidos
            </Link>
            <Link href="/admin/usuarios" style={{ display: 'block', padding: 'var(--space-4)', backgroundColor: 'var(--color-surface-hover)', borderRadius: 'var(--radius-md)', textAlign: 'center', fontWeight: 500, transition: 'all var(--transition-fast)' }}>
              Gestionar Usuarios
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
