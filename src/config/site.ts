/** Site configuration — single source of truth */

export const siteConfig = {
  name: 'GRANADA PD',
  shortName: 'GP',
  description:
    'Portal de GRANADA PD, experiencia de roleplay de emergencias en Roblox ambientada en Granada.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  locale: 'es-ES',
  copyright: '© 2026 GRANADA PD. Todos los derechos reservados.',

  /* --- Links --- */
  links: {
    discord: process.env.NEXT_PUBLIC_DISCORD_URL || null,
    game: process.env.NEXT_PUBLIC_GAME_URL || null,
    status: process.env.NEXT_PUBLIC_STATUS_URL || null,
    applications:
      'https://script.google.com/macros/s/AKfycbxrjg8dBzBcIha6D5foPNjl6HNsZdZWl3M9L_YQ_ldURUJrdCVvVW6AqLBSK_Kq1OLosA/exec',
  },

  /* --- Campaigns --- */
  campaign: {
    enabled: false,
    title: 'Especial Navidad 2026',
    subtitle: 'Contenido especial de temporada',
    image: null,
    startAt: '2026-12-01',
    endAt: '2027-01-07',
    theme: 'christmas',
  },

  /* --- Applications --- */
  applications: {
    categories: [
      {
        id: 'admin',
        name: 'Equipo Administrativo',
        description: 'Acceso como Funcionario en Prácticas.',
        sections: 9,
      },
      {
        id: 'dev',
        name: 'Departamento de Desarrollo',
        description:
          'Construcción, sistemas, modelado, texturas, animación e interfaces.',
        sections: 8,
      },
      {
        id: 'delivery',
        name: 'Entrega de Trabajo',
        description: 'Solo para desarrolladores admitidos. Una por cada encargo.',
        sections: 4,
      },
    ],
  },

  /* --- Support categories --- */
  supportCategories: [
    { id: 'technical', name: 'Problemas técnicos' },
    { id: 'access', name: 'Acceso' },
    { id: 'account', name: 'Cuenta' },
    { id: 'gameplay', name: 'Juego' },
    { id: 'bugs', name: 'Errores' },
    { id: 'players', name: 'Jugadores' },
    { id: 'sanctions', name: 'Sanciones' },
    { id: 'discord', name: 'Discord' },
    { id: 'other', name: 'Otras consultas' },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
