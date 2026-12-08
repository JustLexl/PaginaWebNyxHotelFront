import { LandingContent } from '../models/landing-content.model';

export const DEFAULT_LANDING_CONTENT: LandingContent = {
  header: {
    brandName: 'Hotel Nyx Cancún',
    navLinks: [
      { label: 'Restaurantes', href: '#restaurantes' },
      { label: 'Bares', href: '#bares' },
      { label: 'Bienestar & Spa', href: '#bienestar-spa' },
      { label: 'Piscinas', href: '#piscinas' },
      { label: 'Ubicación', href: '#ubicacion' },
    ],
    ctaLabel: 'Contactar',
    ctaHref: '#ubicacion',
  },
  hero: {
    imageUrl: '/images/vistaarea.jpg',
    imageAlt: 'Vista aérea de Hotel Nyx Cancún en la Zona Hotelera',
    slides: [
      {
        imageUrl: '/images/vistaarea.jpg',
        imageAlt: 'Vista aérea de Hotel Nyx Cancún en la Zona Hotelera',
        caption: 'Vista aérea · Cancún',
      },
      {
        imageUrl: '/images/vistasinpersonashotel.jpeg',
        imageAlt: 'Vista de la playa y Hotel Nyx Cancún frente al mar Caribe',
        caption: 'Playa · Hotel Nyx Cancún',
      },
      {
        imageUrl: '/images/hero-alberca-nyx.jpg',
        imageAlt: 'Alberca infinita y palapas de Hotel Nyx Cancún frente al mar Caribe',
        caption: 'Alberca infinita · Amanecer en Cancún',
      },
    ],
    videoUrl: '',
    videoTitle: 'Alberca infinita · Amanecer en Cancún',
    videoMeta: '01 / 03 · Galería',
    soundLabel: 'Sonido',
    locationTag: 'Blvd. Kukulcán Km 11.5 · Cancún, Quintana Roo',
    headline: 'Tu refugio frente al mar Caribe',
    description:
      'En Hotel Nyx Cancún cada detalle está pensado para disfrutar al máximo la Zona Hotelera: gastronomía frente al mar, bares con ambiente relajado, espacios de bienestar y spa, y piscinas con vistas abiertas al Caribe.',
    primaryCtaLabel: 'Descubrir experiencias',
    primaryCtaHref: '#restaurantes',
    secondaryCtaLabel: 'Cómo llegar',
    secondaryCtaHref: '#ubicacion',
  },
  experiences: [
    {
      id: 'restaurantes',
      eyebrow: '01 · Gastronomía',
      title: 'Restaurantes',
      description:
        'Espacio reservado para describir la propuesta culinaria del hotel: desayunos frente al mar, cocina mexicana e internacional, y experiencias gastronómicas de temporada.',
      schedule: '07:00 – 23:00',
      highlights: ['Cocina de costa', 'Desayuno y cena', 'Vista al mar'],
      icon: 'restaurant',
      layout: 'split-diagonal',
      images: [
        {
          url: '/images/restaurantes/JaguarFoto.jpg',
          alt: 'Restaurante Jaguar en Hotel Nyx Cancún',
          caption: 'Jaguar',
        },
        {
          url: '/images/restaurantes/ArbolFoto.jpg',
          alt: 'Ambiente gastronómico en Hotel Nyx Cancún',
          caption: 'Restaurante',
        },
        {
          url: '/images/restaurantes/DeckFotoAfuera.jpg',
          alt: 'Terraza Deck frente al mar en Hotel Nyx Cancún',
          caption: 'Deck',
        },
        {
          url: '/images/restaurantes/deckprimeraimagen.jpg',
          alt: 'Restaurante Deck en Hotel Nyx Cancún',
          caption: 'Deck · Vista 1',
        },
        {
          url: '/images/restaurantes/RESTChiantiPrimeraVista.jpg',
          alt: 'Interior del restaurante Chianti en Hotel Nyx Cancún',
          caption: 'Chianti · Vista 1',
        },
        {
          url: '/images/restaurantes/RestauranteChiantiSegundaVista.jpg',
          alt: 'Salón del restaurante Chianti en Hotel Nyx Cancún',
          caption: 'Chianti · Vista 2',
        },
      ],
    },
    {
      id: 'bares',
      eyebrow: '02 · Mixología & Ambiente',
      title: 'Bares',
      description:
        'Espacio reservado para presentar los bares del resort: coctelería de autor, bebidas refrescantes junto a la alberca y atardeceres relajados frente a la playa.',
      schedule: '11:00 – 00:00',
      highlights: ['Coctelería fresca', 'Bar en piscina', 'Ambiente al atardecer'],
      icon: 'local_bar',
      images: [
        { url: '', alt: 'Bar principal de Hotel Nyx Cancún', caption: 'Foto principal · Bar' },
        { url: '', alt: 'Coctelería de autor', caption: 'Foto 2 · Bebidas' },
        { url: '', alt: 'Zona lounge y bar', caption: 'Foto 3 · Terraza' },
      ],
    },
    {
      id: 'bienestar-spa',
      eyebrow: '03 · Relajación',
      title: 'Bienestar & Spa',
      description:
        'Espacio reservado para mostrar los tratamientos de spa, masajes relajantes frente al sonido del mar y rituales diseñados para renovar cuerpo y mente.',
      schedule: '09:00 – 20:00',
      highlights: ['Masajes y faciales', 'Cabinas de relajación', 'Atención personalizada'],
      icon: 'spa',
      images: [
        { url: '', alt: 'Zona de Spa en Hotel Nyx Cancún', caption: 'Foto principal · Spa' },
        { url: '', alt: 'Tratamientos de bienestar', caption: 'Foto 2 · Tratamientos' },
        { url: '', alt: 'Espacio de relajación', caption: 'Foto 3 · Bienestar' },
      ],
    },
    {
      id: 'piscinas',
      eyebrow: '04 · Sol & Agua',
      title: 'Piscinas & Albercas',
      description:
        'Espacio reservado para destacar las albercas del hotel, zonas de camastros, palapas junto al mar y áreas pensadas para descansar bajo el sol de Cancún.',
      schedule: '08:00 – 21:00',
      highlights: ['Alberca infinita', 'Camastros y palapas', 'Acceso directo a la playa'],
      icon: 'pool',
      images: [
        { url: '', alt: 'Alberca principal de Hotel Nyx Cancún', caption: 'Foto principal · Alberca' },
        { url: '', alt: 'Área de camastros y sombra', caption: 'Foto 2 · Camastros' },
        { url: '', alt: 'Vista al mar desde la piscina', caption: 'Foto 3 · Vista al Caribe' },
      ],
    },
  ],
  location: {
    eyebrow: 'Cómo llegar',
    title: 'Ubicación',
    address: 'Blvd. Kukulcán Km 11.5, Zona Hotelera, Cancún, Q.R.',
    description:
      'A 22 minutos del Aeropuerto Internacional de Cancún (CUN), frente al mar Caribe con traslado privado bajo solicitud y atención las 24 horas.',
    email: 'concierge@hotelnyxcancun.mx',
    phone: '+52 (998) 555 0148',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=NYX+Hotel+Cancun,+Blvd.+Kukulcan+Km+11.5,+Zona+Hotelera,+Cancun&t=&z=16&ie=UTF8&iwloc=&output=embed',
    ctaLabel: 'Contactar concierge',
    ctaHref: 'mailto:concierge@hotelnyxcancun.mx',
  },
  footer: {
    brandName: 'Hotel Nyx Cancún',
    copyrightText: 'Cancún, Quintana Roo, México · Todos los derechos reservados',
  },
};
