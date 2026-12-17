import type { Metadata } from "next";
 import { PageHero, Section, Cards, Contents, FAQ, Notice } from "@/components/ui/Editorial";

 export const metadata: Metadata = {title: "Normativa", description: "Principios de convivencia y roleplay que te ayudan a entender cómo participar sin perjudicar la experiencia de los demás."};
 export default function Page() {
 return <><PageHero code={"Normativa"} title={"Juega con"} accent={"responsabilidad."} description={"Principios de convivencia y roleplay que te ayudan a entender cómo participar sin perjudicar la experiencia de los demás."} actions={[
  {
    "label": "Consultar reportes",
    "href": "/guias/sanciones",
    "secondary": false
  },
  {
    "label": "Normas de Roblox",
    "href": "https://en.help.roblox.com/hc/es",
    "secondary": true
  }
]}/>
 <Section label={"01 / CONTEXTO"} title={"Antes de entrar"}><Notice>Este contenido es una guía orientativa de convivencia, no un reglamento oficial aprobado. El equipo debe validar y publicar las normas específicas, sanciones y requisitos de acceso antes de que puedan considerarse vinculantes.</Notice><Contents entries={[
  {
    "id": "respeto",
    "title": "Respeto y convivencia",
    "text": "Trata a los demás jugadores con respeto. Evita acoso, insultos, discriminación y cualquier conducta que convierta la experiencia en un entorno hostil.",
    "points": [
      "No compartas información privada de otros usuarios.",
      "Separa los conflictos de rol de los personales."
    ]
  },
  {
    "id": "ic-ooc",
    "title": "Dentro y fuera de rol",
    "text": "Distingue IC y OOC: la información del jugador no es automáticamente conocimiento de su personaje. No uses conversaciones externas para ganar ventajas dentro de una escena.",
    "points": [
      "Evita metagaming.",
      "Aclara dudas fuera de personaje sin romper escenas innecesariamente."
    ]
  },
  {
    "id": "coherencia",
    "title": "Coherencia narrativa",
    "text": "Interpreta las consecuencias de tus acciones y permite a los demás responder. Evita imponer acciones o resultados de forma unilateral.",
    "points": [
      "Evita powergaming.",
      "No ignores el contexto de la escena."
    ]
  },
  {
    "id": "servicios",
    "title": "Roles y permisos",
    "text": "Utiliza únicamente los roles, vehículos y funciones a los que tengas acceso legítimo. Respeta las indicaciones de los responsables de cada área.",
    "points": [
      "No suplantes miembros del equipo.",
      "No interfieras con emergencias sin motivo narrativo."
    ]
  },
  {
    "id": "exploits",
    "title": "Juego limpio",
    "text": "No emplees exploits, trampas o errores de la experiencia para conseguir ventajas. Si detectas un fallo, documenta lo ocurrido y comunícalo al equipo.",
    "points": [
      "No difundas métodos de abuso.",
      "No repitas un fallo para sacar provecho."
    ],
    "action": {
      "href": "/soporte",
      "label": "Reportar incidencia"
    }
  },
  {
    "id": "moderacion",
    "title": "Reportes y apelaciones",
    "text": "Presenta evidencias relevantes y describe los hechos con claridad. Las decisiones y los plazos corresponden al equipo según su normativa vigente.",
    "points": [
      "Evita reportes falsos o coordinados para acosar.",
      "Utiliza los canales habilitados."
    ],
    "action": {
      "href": "/guias/sanciones",
      "label": "Guía de reportes"
    }
  }
]}/></Section><Section label={"02 / CONVIVENCIA"} title={"Principios de roleplay"}><Cards entries={[
  {
    "id": "respeto",
    "title": "Respeto y convivencia",
    "text": "Trata a los demás jugadores con respeto. Evita acoso, insultos, discriminación y cualquier conducta que convierta la experiencia en un entorno hostil.",
    "points": [
      "No compartas información privada de otros usuarios.",
      "Separa los conflictos de rol de los personales."
    ]
  },
  {
    "id": "ic-ooc",
    "title": "Dentro y fuera de rol",
    "text": "Distingue IC y OOC: la información del jugador no es automáticamente conocimiento de su personaje. No uses conversaciones externas para ganar ventajas dentro de una escena.",
    "points": [
      "Evita metagaming.",
      "Aclara dudas fuera de personaje sin romper escenas innecesariamente."
    ]
  },
  {
    "id": "coherencia",
    "title": "Coherencia narrativa",
    "text": "Interpreta las consecuencias de tus acciones y permite a los demás responder. Evita imponer acciones o resultados de forma unilateral.",
    "points": [
      "Evita powergaming.",
      "No ignores el contexto de la escena."
    ]
  },
  {
    "id": "servicios",
    "title": "Roles y permisos",
    "text": "Utiliza únicamente los roles, vehículos y funciones a los que tengas acceso legítimo. Respeta las indicaciones de los responsables de cada área.",
    "points": [
      "No suplantes miembros del equipo.",
      "No interfieras con emergencias sin motivo narrativo."
    ]
  },
  {
    "id": "exploits",
    "title": "Juego limpio",
    "text": "No emplees exploits, trampas o errores de la experiencia para conseguir ventajas. Si detectas un fallo, documenta lo ocurrido y comunícalo al equipo.",
    "points": [
      "No difundas métodos de abuso.",
      "No repitas un fallo para sacar provecho."
    ],
    "action": {
      "href": "/soporte",
      "label": "Reportar incidencia"
    }
  },
  {
    "id": "moderacion",
    "title": "Reportes y apelaciones",
    "text": "Presenta evidencias relevantes y describe los hechos con claridad. Las decisiones y los plazos corresponden al equipo según su normativa vigente.",
    "points": [
      "Evita reportes falsos o coordinados para acosar.",
      "Utiliza los canales habilitados."
    ],
    "action": {
      "href": "/guias/sanciones",
      "label": "Guía de reportes"
    }
  }
]}/></Section><Section label={"03 / ACLARACIONES"} title={"Preguntas habituales"}><FAQ items={[
  {
    "q": "¿Cuál es la sanción de una infracción?",
    "a": "Depende de la normativa oficial, el contexto y la valoración del equipo. No se establece una tabla de sanciones sin confirmación."
  },
  {
    "q": "¿Dónde puedo reportar un jugador?",
    "a": "Prepara los hechos y las evidencias en el centro de ayuda y consulta el canal oficial disponible."
  },
  {
    "q": "¿Estas reglas sustituyen a las de Roblox?",
    "a": "No. Las normas de Roblox siguen siendo aplicables en su plataforma."
  }
]}/></Section>
 </>;
 }
