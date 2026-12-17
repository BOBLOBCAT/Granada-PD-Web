import type { Metadata } from "next";
 import { PageHero, Section, Cards, Contents, NextStep } from "@/components/ui/Editorial";

 export const metadata: Metadata = {title: "El juego", description: "Descubre la identidad de Granada PD: una experiencia de Roblox donde la interpretación, los servicios de emergencia y el trabajo en equipo dan forma a la historia."};
 export default function Page() {
 return <><PageHero code={"El juego"} title={"Una ciudad."} accent={"Muchos roles."} description={"Descubre la identidad de Granada PD: una experiencia de Roblox donde la interpretación, los servicios de emergencia y el trabajo en equipo dan forma a la historia."} actions={[
  {
    "label": "Cómo jugar",
    "href": "/como-jugar",
    "secondary": false
  },
  {
    "label": "Explorar servicios",
    "href": "#facciones",
    "secondary": true
  }
]}/>
 <Section label={"01 / EXPLORAR"} title={"Conoce el proyecto"}><Contents entries={[
  {
    "id": "concepto",
    "title": "Una ciudad, muchas historias",
    "text": "Granada PD es una experiencia de roleplay en Roblox inspirada en Granada. El objetivo no es acumular victorias, sino construir escenas coherentes entre jugadores, con servicios de emergencia, coordinación y decisiones que tienen sentido dentro del personaje.",
    "points": [
      "Participa en situaciones de rol con otros jugadores.",
      "Respeta los límites de tu personaje y de cada escena.",
      "Prioriza la colaboración sobre el resultado."
    ],
    "action": {
      "href": "/como-jugar",
      "label": "Empezar a jugar"
    },
    "tag": "01 / IDENTIDAD"
  },
  {
    "id": "ambientacion",
    "title": "Ambientación urbana",
    "text": "La ciudad sirve como escenario narrativo para la actividad cotidiana y las emergencias. La inspiración granadina aporta una identidad reconocible sin convertir el juego en una simulación exacta de la ciudad real.",
    "points": [
      "Diferencia entre el mundo de ficción y la realidad.",
      "Adapta tu actuación al lugar y al contexto."
    ]
  },
  {
    "id": "mundo",
    "title": "La ciudad como escenario",
    "text": "Una calle, una zona residencial o una intervención de emergencia pueden convertirse en el punto de partida de una historia. La variedad nace de las decisiones de los participantes, no solo del entorno.",
    "points": [
      "Cede espacio para que otros personajes intervengan.",
      "No fuerces situaciones sin dar oportunidad de respuesta."
    ]
  },
  {
    "id": "gameplay",
    "title": "Roleplay cooperativo",
    "text": "Interpreta a tu personaje, escucha las comunicaciones y actúa de acuerdo con la escena. El ritmo puede pasar de una conversación tranquila a una intervención que requiere coordinación entre varios equipos.",
    "points": [
      "Mantén separada la información dentro y fuera de rol.",
      "Evita acciones que rompan la continuidad narrativa."
    ],
    "action": {
      "href": "/guias/inicio",
      "label": "Guía de roleplay"
    }
  },
  {
    "id": "sistemas",
    "title": "Interacción y coordinación",
    "text": "Las funciones concretas dependen de la versión disponible de la experiencia. Como jugador, familiarízate con la interfaz, las instrucciones del servidor y los canales de comunicación antes de intervenir.",
    "points": [
      "Consulta las indicaciones del propio juego.",
      "Reporta errores con contexto y pasos de reproducción."
    ],
    "action": {
      "href": "/soporte",
      "label": "Resolver dudas"
    }
  },
  {
    "id": "facciones",
    "title": "Servicios de emergencia",
    "text": "La identidad de Granada PD gira en torno a la policía, la asistencia sanitaria y los bomberos. Cada servicio aporta una perspectiva diferente a una misma emergencia. El acceso y las funciones exactas se rigen por la organización del proyecto.",
    "points": [
      "Policía: gestión de escenas y convivencia.",
      "Sanitarios: atención y traslado ficticios.",
      "Bomberos: rescate y control de riesgos dentro del rol."
    ],
    "action": {
      "href": "/guias/procedimientos",
      "label": "Conocer los roles"
    }
  },
  {
    "id": "profesiones",
    "title": "Tu papel en la historia",
    "text": "Escoge las opciones de rol que estén disponibles en Roblox y respeta los requisitos que indique el equipo. Si quieres colaborar fuera del juego, el portal de solicitudes recoge las vías administrativa y de desarrollo.",
    "points": [
      "Aprende las responsabilidades de tu rol.",
      "No suplantes cargos ni permisos que no tienes."
    ],
    "action": {
      "href": "/solicitudes",
      "label": "Ver solicitudes"
    }
  },
  {
    "id": "vehiculos",
    "title": "Movilidad y emergencias",
    "text": "Los vehículos forman parte de la interpretación de escenas urbanas. Conduce de acuerdo con el contexto, evita interrumpir actuaciones ajenas y utiliza los recursos disponibles en tu rol de manera responsable.",
    "points": [
      "Evita colisiones intencionadas fuera de una escena acordada.",
      "Mantén libres los accesos cuando hay una emergencia."
    ],
    "action": {
      "href": "/guias/vehiculos",
      "label": "Guía de vehículos"
    }
  },
  {
    "id": "escenarios",
    "title": "Historias que conectan",
    "text": "Una incidencia de tráfico, una asistencia sanitaria o una emergencia urbana son ejemplos de situaciones narrativas posibles. El resultado depende del contexto y de las personas que participan; no son una lista de misiones confirmadas.",
    "points": [
      "Comunica lo que sucede sin monopolizar la escena.",
      "Da continuidad al rol una vez resuelta la incidencia."
    ]
  }
]}/></Section><Section label={"02 / UNIVERSO"} title={"Dentro de Granada PD"} intro={"Nueve aspectos para entender la propuesta de rol y orientarte antes de entrar."}><Cards entries={[
  {
    "id": "concepto",
    "title": "Una ciudad, muchas historias",
    "text": "Granada PD es una experiencia de roleplay en Roblox inspirada en Granada. El objetivo no es acumular victorias, sino construir escenas coherentes entre jugadores, con servicios de emergencia, coordinación y decisiones que tienen sentido dentro del personaje.",
    "points": [
      "Participa en situaciones de rol con otros jugadores.",
      "Respeta los límites de tu personaje y de cada escena.",
      "Prioriza la colaboración sobre el resultado."
    ],
    "action": {
      "href": "/como-jugar",
      "label": "Empezar a jugar"
    },
    "tag": "01 / IDENTIDAD"
  },
  {
    "id": "ambientacion",
    "title": "Ambientación urbana",
    "text": "La ciudad sirve como escenario narrativo para la actividad cotidiana y las emergencias. La inspiración granadina aporta una identidad reconocible sin convertir el juego en una simulación exacta de la ciudad real.",
    "points": [
      "Diferencia entre el mundo de ficción y la realidad.",
      "Adapta tu actuación al lugar y al contexto."
    ]
  },
  {
    "id": "mundo",
    "title": "La ciudad como escenario",
    "text": "Una calle, una zona residencial o una intervención de emergencia pueden convertirse en el punto de partida de una historia. La variedad nace de las decisiones de los participantes, no solo del entorno.",
    "points": [
      "Cede espacio para que otros personajes intervengan.",
      "No fuerces situaciones sin dar oportunidad de respuesta."
    ]
  },
  {
    "id": "gameplay",
    "title": "Roleplay cooperativo",
    "text": "Interpreta a tu personaje, escucha las comunicaciones y actúa de acuerdo con la escena. El ritmo puede pasar de una conversación tranquila a una intervención que requiere coordinación entre varios equipos.",
    "points": [
      "Mantén separada la información dentro y fuera de rol.",
      "Evita acciones que rompan la continuidad narrativa."
    ],
    "action": {
      "href": "/guias/inicio",
      "label": "Guía de roleplay"
    }
  },
  {
    "id": "sistemas",
    "title": "Interacción y coordinación",
    "text": "Las funciones concretas dependen de la versión disponible de la experiencia. Como jugador, familiarízate con la interfaz, las instrucciones del servidor y los canales de comunicación antes de intervenir.",
    "points": [
      "Consulta las indicaciones del propio juego.",
      "Reporta errores con contexto y pasos de reproducción."
    ],
    "action": {
      "href": "/soporte",
      "label": "Resolver dudas"
    }
  },
  {
    "id": "facciones",
    "title": "Servicios de emergencia",
    "text": "La identidad de Granada PD gira en torno a la policía, la asistencia sanitaria y los bomberos. Cada servicio aporta una perspectiva diferente a una misma emergencia. El acceso y las funciones exactas se rigen por la organización del proyecto.",
    "points": [
      "Policía: gestión de escenas y convivencia.",
      "Sanitarios: atención y traslado ficticios.",
      "Bomberos: rescate y control de riesgos dentro del rol."
    ],
    "action": {
      "href": "/guias/procedimientos",
      "label": "Conocer los roles"
    }
  },
  {
    "id": "profesiones",
    "title": "Tu papel en la historia",
    "text": "Escoge las opciones de rol que estén disponibles en Roblox y respeta los requisitos que indique el equipo. Si quieres colaborar fuera del juego, el portal de solicitudes recoge las vías administrativa y de desarrollo.",
    "points": [
      "Aprende las responsabilidades de tu rol.",
      "No suplantes cargos ni permisos que no tienes."
    ],
    "action": {
      "href": "/solicitudes",
      "label": "Ver solicitudes"
    }
  },
  {
    "id": "vehiculos",
    "title": "Movilidad y emergencias",
    "text": "Los vehículos forman parte de la interpretación de escenas urbanas. Conduce de acuerdo con el contexto, evita interrumpir actuaciones ajenas y utiliza los recursos disponibles en tu rol de manera responsable.",
    "points": [
      "Evita colisiones intencionadas fuera de una escena acordada.",
      "Mantén libres los accesos cuando hay una emergencia."
    ],
    "action": {
      "href": "/guias/vehiculos",
      "label": "Guía de vehículos"
    }
  },
  {
    "id": "escenarios",
    "title": "Historias que conectan",
    "text": "Una incidencia de tráfico, una asistencia sanitaria o una emergencia urbana son ejemplos de situaciones narrativas posibles. El resultado depende del contexto y de las personas que participan; no son una lista de misiones confirmadas.",
    "points": [
      "Comunica lo que sucede sin monopolizar la escena.",
      "Da continuidad al rol una vez resuelta la incidencia."
    ]
  }
]}/></Section><NextStep title={"Tu primera escena"} text={"No necesitas conocer todos los procedimientos para empezar. Lee la guía de acceso y aprende a tu ritmo."} actions={[
  {
    "label": "Cómo jugar",
    "href": "/como-jugar",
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
