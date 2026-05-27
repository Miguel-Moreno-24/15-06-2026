import React from 'react';
import Link from 'next/link';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export default function RegisterPage() {
  return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh', padding: 'var(--space-12) 0' }}>
      <div style={{ width: '100%', maxWidth: '400px', backgroundColor: 'var(--color-surface)', padding: 'var(--space-8)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', border: '1px solid var(--color-border)' }}>
        
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
          <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)' }}>
            Crear Cuenta
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>
            Únete a FerreSoft para realizar tus compras
          </p>
        </div>

        <form style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <Input label="Nombre Completo" type="text" placeholder="Juan Pérez" required />
          <Input label="Correo Electrónico" type="email" placeholder="ejemplo@correo.com" required />
          <Input label="Contraseña" type="password" placeholder="••••••••" required />
          <Input label="Confirmar Contraseña" type="password" placeholder="••••••••" required />

          <Button type="button" variant="primary" fullWidth style={{ marginTop: 'var(--space-4)' }}>
            Registrarse
          </Button>
        </form>

        <div style={{ textAlign: 'center', marginTop: 'var(--space-6)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
          ¿Ya tienes una cuenta?{' '}
          <Link href="/auth/login" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
            Inicia sesión
          </Link>
        </div>
      </div>
    </div>
  );
}
