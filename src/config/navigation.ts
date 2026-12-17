/** Navigation configuration */

export interface NavItem {
  label: string;
  href: string;
  section?: string;
  children?: NavItem[];
}

export const mainNavigation: NavItem[] = [
  { label: 'Inicio', href: '/' },
  { label: 'El Juego', href: '/juego' },
  { label: 'Cómo Jugar', href: '/como-jugar' },
  { label: 'Guías', href: '/guias' },
  { label: 'Normativa', href: '/normativa' },
  { label: 'Comunidad', href: '/comunidad' },
  { label: 'Noticias', href: '/noticias' },
  { label: 'Soporte', href: '/soporte' },
];

export const supportNavigation: NavItem[] = [
  { label: 'Estado', href: '/estado' },
  { label: 'Solicitudes', href: '/solicitudes' },
  { label: 'Parches', href: '/parches' },
];

export const footerNavigation = {
  primary: [
    { label: 'El Juego', href: '/juego' },
    { label: 'Cómo Jugar', href: '/como-jugar' },
    { label: 'Guías', href: '/guias' },
    { label: 'Noticias', href: '/noticias' },
    { label: 'Normativa', href: '/normativa' },
    { label: 'Comunidad', href: '/comunidad' },
  ],
  support: [
    { label: 'Soporte', href: '/soporte' },
    { label: 'Estado', href: '/estado' },
    { label: 'Solicitudes', href: '/solicitudes' },
    { label: 'Parches', href: '/parches' },
    { label: 'Cuenta', href: '/cuenta' },
  ],
  legal: [
    { label: 'Privacidad', href: '/legal/privacidad' },
    { label: 'Términos', href: '/legal/terminos' },
    { label: 'Aviso Legal', href: '/legal/aviso-legal' },
  ],
} as const;
