import React from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export default function ContactoPage() {
  return (
    <div className="container" style={{ padding: 'var(--space-12) 0' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h1 style={{ fontSize: 'var(--font-size-3xl)', marginBottom: 'var(--space-6)', textAlign: 'center' }}>
          Contáctanos
        </h1>
        <p style={{ color: 'var(--color-text-secondary)', textAlign: 'center', marginBottom: 'var(--space-8)' }}>
          ¿Tienes alguna duda sobre nuestros productos o necesitas asesoramiento? Escríbenos y nuestro equipo te responderá a la brevedad.
        </p>

        <form style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', backgroundColor: 'var(--color-surface)', padding: 'var(--space-8)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
            <Input label="Nombre" placeholder="Tu nombre" required />
            <Input label="Apellido" placeholder="Tu apellido" required />
          </div>
          <Input label="Correo Electrónico" type="email" placeholder="ejemplo@correo.com" required />
          <Input label="Asunto" placeholder="¿En qué podemos ayudarte?" required />
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
            <label style={{ fontSize: 'var(--font-size-sm)', fontWeight: 500, color: 'var(--color-text-primary)' }}>
              Mensaje
            </label>
            <textarea 
              rows={5} 
              placeholder="Escribe tu mensaje aquí..."
              style={{
                width: '100%',
                padding: 'var(--space-2) var(--space-3)',
                fontSize: 'var(--font-size-base)',
                fontFamily: 'var(--font-family)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-md)',
                outline: 'none',
                resize: 'vertical'
              }}
              required
            ></textarea>
          </div>

          <Button type="button" variant="primary" size="lg" style={{ marginTop: 'var(--space-4)' }}>
            Enviar Mensaje
          </Button>
        </form>
      </div>
    </div>
  );
}
