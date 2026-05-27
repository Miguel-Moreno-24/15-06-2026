import { Product } from '../types';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Taladro Percutor Inalámbrico 20V',
    description: 'Potente taladro percutor inalámbrico con batería de larga duración, ideal para trabajos pesados en concreto y madera.',
    price: 149.99,
    category: 'Herramientas Eléctricas',
    imageUrl: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=500&q=80',
    stock: 15,
    featured: true,
  },
  {
    id: '2',
    name: 'Set de Llaves de Tubo 108 Piezas',
    description: 'Completo set de llaves de tubo de acero cromo vanadio, resistente a la corrosión.',
    price: 89.50,
    category: 'Herramientas Manuales',
    imageUrl: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=500&q=80',
    stock: 30,
    featured: true,
  },
  {
    id: '3',
    name: 'Martillo de Carpintero 16 oz',
    description: 'Martillo con mango de fibra de vidrio para absorción de impactos y agarre ergonómico.',
    price: 15.75,
    category: 'Herramientas Manuales',
    imageUrl: 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&w=500&q=80',
    stock: 50,
    featured: false,
  },
  {
    id: '4',
    name: 'Sierra Circular 7-1/4" 1500W',
    description: 'Sierra circular de alto rendimiento para cortes precisos en madera y materiales similares.',
    price: 120.00,
    category: 'Herramientas Eléctricas',
    imageUrl: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=500&q=80',
    stock: 10,
    featured: true,
  },
  {
    id: '5',
    name: 'Cinta Métrica 5m',
    description: 'Cinta métrica resistente con recubrimiento de nylon y bloqueo automático.',
    price: 8.99,
    category: 'Medición',
    imageUrl: 'https://images.unsplash.com/photo-1543168343-4613cbfdb541?auto=format&fit=crop&w=500&q=80',
    stock: 100,
    featured: false,
  },
  {
    id: '6',
    name: 'Amoladora Angular 4-1/2" 800W',
    description: 'Amoladora angular compacta y ligera, perfecta para esmerilar y cortar metales.',
    price: 45.00,
    category: 'Herramientas Eléctricas',
    imageUrl: 'https://images.unsplash.com/photo-1588665046267-31fa40a43922?auto=format&fit=crop&w=500&q=80',
    stock: 25,
    featured: false,
  }
];

export const categories = [
  'Todas',
  'Herramientas Eléctricas',
  'Herramientas Manuales',
  'Medición',
  'Construcción',
  'Pintura'
];
