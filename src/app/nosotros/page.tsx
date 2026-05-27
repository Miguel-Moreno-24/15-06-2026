import React from 'react';
import Image from 'next/image';

export default function NosotrosPage() {
  return (
    <div className="container" style={{ padding: 'var(--space-12) 0' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: 'var(--font-size-3xl)', marginBottom: 'var(--space-6)', textAlign: 'center', color: 'var(--color-primary)' }}>
          Sobre FerreSoft
        </h1>
        
        <div style={{ position: 'relative', width: '100%', height: '300px', borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: 'var(--space-8)' }}>
          <Image 
            src="https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&w=800&q=80" 
            alt="Interior de ferretería"
            fill
            style={{ objectFit: 'cover' }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-lg)', lineHeight: 1.6 }}>
          <p>
            En <strong>FerreSoft</strong> somos más que una ferretería en línea; somos tu socio estratégico para cualquier proyecto de construcción, remodelación o bricolaje. Fundada con la misión de facilitar el acceso a herramientas y materiales de primera calidad, nuestra plataforma digital permite a profesionales y entusiastas encontrar exactamente lo que necesitan sin salir de su hogar u obra.
          </p>

          <h2 style={{ fontSize: 'var(--font-size-2xl)', color: 'var(--color-text-primary)', marginTop: 'var(--space-4)' }}>Nuestra Misión</h2>
          <p>
            Proveer las mejores herramientas, materiales y asesoramiento experto a nuestros clientes de forma rápida, segura y confiable, impulsando el éxito de sus proyectos grandes y pequeños.
          </p>

          <h2 style={{ fontSize: 'var(--font-size-2xl)', color: 'var(--color-text-primary)', marginTop: 'var(--space-4)' }}>Nuestra Visión</h2>
          <p>
            Convertirnos en el líder indiscutible del comercio electrónico de ferretería a nivel regional, reconocidos por nuestra innovación tecnológica, extenso catálogo y servicio al cliente inigualable.
          </p>

          <h2 style={{ fontSize: 'var(--font-size-2xl)', color: 'var(--color-text-primary)', marginTop: 'var(--space-4)' }}>¿Por qué elegirnos?</h2>
          <ul style={{ listStyleType: 'disc', paddingLeft: 'var(--space-6)' }}>
            <li><strong>Variedad:</strong> Amplio catálogo con miles de productos de las marcas más reconocidas.</li>
            <li><strong>Comodidad:</strong> Compra 24/7 desde cualquier dispositivo y recibe en la puerta de tu obra.</li>
            <li><strong>Asesoría:</strong> Equipo de expertos listos para ayudarte a elegir la herramienta adecuada.</li>
            <li><strong>Garantía:</strong> Todos nuestros productos cuentan con garantía de fábrica y política de devoluciones flexibles.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
