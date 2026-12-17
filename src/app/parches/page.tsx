import type { Metadata } from "next";
 import { PageHero, Section, Cards, Notice } from "@/components/ui/Editorial";

 export const metadata: Metadata = {title: "Parches", description: "Un espacio para consultar las versiones y mejoras de Granada PD sin confundir los cambios de la web con los del juego."};
 export default function Page() {
 return <><PageHero code={"Parches"} title={"Registro de"} accent={"cambios."} description={"Un espacio para consultar las versiones y mejoras de Granada PD sin confundir los cambios de la web con los del juego."} actions={[
  {
    "label": "Noticias",
    "href": "/noticias",
    "secondary": false
  },
  {
    "label": "Reportar error",
    "href": "/soporte#reporte",
    "secondary": true
  }
]}/>
 <Section label={"01 / HISTORIAL"} title={"Notas del juego"}><Notice>Todavía no hay notas de parche oficiales en el contenido recibido. No se asignan fechas, versiones ni cambios ficticios.</Notice><Cards entries={[
  {
    "id": "novedades",
    "title": "Nuevas funciones",
    "text": "Aquí se documentarán las funciones incorporadas cuando el equipo publique una versión, indicando qué cambia y a quién afecta."
  },
  {
    "id": "correcciones",
    "title": "Correcciones",
    "text": "Las notas de corrección permitirán identificar errores resueltos, problemas conocidos y posibles acciones necesarias para los jugadores."
  },
  {
    "id": "equilibrio",
    "title": "Ajustes de experiencia",
    "text": "Los cambios de roles, interacción o equilibrio se explicarán con el contexto que facilite el equipo."
  }
]}/></Section><Section label={"02 / PORTAL"} title={"Mejoras de esta web"}><Cards entries={[
  {
    "id": "acceso",
    "title": "Acceso y orientación",
    "text": "Se ha revisado el contenido para explicar que Granada PD es una experiencia de Roblox y no un juego independiente.",
    "action": {
      "href": "/como-jugar",
      "label": "Ver acceso"
    }
  },
  {
    "id": "documentacion",
    "title": "Guías y navegación",
    "text": "Se han añadido rutas de lectura, filtros y recursos de ayuda. Estos cambios pertenecen al portal web, no a la experiencia de Roblox.",
    "action": {
      "href": "/guias",
      "label": "Ver guías"
    }
  },
  {
    "id": "soporte",
    "title": "Preparación de reportes",
    "text": "El centro de ayuda permite elaborar un reporte local, copiarlo o descargarlo. No implica una integración con tickets.",
    "action": {
      "href": "/soporte#reporte",
      "label": "Preparar reporte"
    }
  }
]}/></Section>
 </>;
 }
