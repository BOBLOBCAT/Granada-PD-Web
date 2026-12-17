import type { Metadata } from "next";
 import { PageHero, Section, Cards, NextStep, ActionLink } from "@/components/ui/Editorial";
 import {siteConfig} from "@/config/site";
 export const metadata: Metadata = {title: "Comunidad", description: "Granada PD reúne a jugadores que construyen historias, personas que mantienen el orden de la comunidad y desarrolladores que dan forma a la experiencia."};
 export default function Page() {
 return <><PageHero code={"Comunidad"} title={"Más que"} accent={"una partida."} description={"Granada PD reúne a jugadores que construyen historias, personas que mantienen el orden de la comunidad y desarrolladores que dan forma a la experiencia."} actions={[
  {
    "label": "Comunidad Discord",
    "href": "#discord",
    "secondary": false
  },
  {
    "label": "Colaborar",
    "href": "/solicitudes",
    "secondary": true
  }
]}/>
 <Section label={"01 / CONECTA"} title={"El punto de encuentro"}><div className="gp-next"><div><p className="gp-kicker">CANAL / DISCORD</p><h2>Comunidad oficial</h2><p>{siteConfig.links.discord?"Accede al servidor desde la invitación configurada.":"La invitación oficial todavía no está configurada en la web. No mostramos enlaces de terceros como si fueran oficiales."}</p></div><div className="gp-actions">{siteConfig.links.discord?<ActionLink label="Abrir Discord" href={siteConfig.links.discord}/>:<ActionLink label="Consultar novedades" href="/noticias"/>}<ActionLink label="Solicitudes" href="/solicitudes" secondary/></div></div></Section><Section label={"02 / PARTICIPA"} title={"Formas de participar"}><Cards entries={[
  {
    "id": "discord",
    "title": "Discord",
    "text": "El punto de encuentro de jugadores y equipo para resolver dudas, compartir información y conocer las novedades. Comprueba siempre que la invitación pertenece al proyecto.",
    "points": [
      "Consulta las normas de cada canal.",
      "Evita compartir información personal."
    ]
  },
  {
    "id": "equipo",
    "title": "Equipo administrativo",
    "text": "La administración ayuda a mantener la convivencia y gestionar las incidencias del proyecto. Si te interesa colaborar, consulta la vía de Funcionario en Prácticas.",
    "points": [
      "Comunicación clara y respeto.",
      "Responsabilidad y criterio."
    ],
    "action": {
      "href": "/solicitudes#admin",
      "label": "Ver candidatura"
    }
  },
  {
    "id": "desarrollo",
    "title": "Departamento de desarrollo",
    "text": "La construcción de experiencias implica diseño, sistemas, modelado, texturas, animación e interfaces. Las solicitudes permiten presentar tu experiencia al equipo.",
    "points": [
      "Explica tus especialidades.",
      "Comparte trabajos propios que puedas mostrar."
    ],
    "action": {
      "href": "/solicitudes#dev",
      "label": "Ver candidatura"
    }
  },
  {
    "id": "eventos",
    "title": "Eventos y actividades",
    "text": "Las actividades dependen de la organización del equipo. Consulta los anuncios oficiales para confirmar fechas, condiciones y detalles antes de participar.",
    "points": [
      "Respeta las instrucciones de los organizadores."
    ],
    "action": {
      "href": "/noticias",
      "label": "Ver tablón"
    }
  },
  {
    "id": "galeria",
    "title": "Contenido de jugadores",
    "text": "Las capturas y vídeos pueden documentar escenas y mostrar el trabajo de la comunidad. Respeta las reglas de publicación, la privacidad y los derechos de autor.",
    "points": [
      "Comparte únicamente contenido autorizado.",
      "No publiques evidencias de moderación en público."
    ]
  },
  {
    "id": "sugerencias",
    "title": "Ideas y aportaciones",
    "text": "Una sugerencia útil explica qué problema intenta resolver y cómo mejoraría la experiencia. Puedes preparar una consulta y presentarla por los canales habilitados.",
    "points": [
      "Describe la propuesta y su utilidad.",
      "Distingue ideas de errores confirmados."
    ],
    "action": {
      "href": "/soporte#reporte",
      "label": "Preparar sugerencia"
    }
  }
]}/></Section><NextStep title={"¿Quieres ir un paso más allá?"} text={"Consulta las categorías del equipo y el formulario de candidatura."} actions={[
  {
    "label": "Ver solicitudes",
    "href": "/solicitudes",
    "secondary": false
  },
  {
    "label": "Normativa",
    "href": "/normativa",
    "secondary": true
  }
]}/>
 </>;
 }
