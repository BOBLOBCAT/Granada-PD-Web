import type { Metadata } from "next";
 import { PageHero, Section, Cards, FAQ } from "@/components/ui/Editorial";
 import { GameAccess } from "@/components/ui/GameAccess"; import { Checklist } from "@/components/ui/Interactive";
 export const metadata: Metadata = {title: "Cómo jugar", description: "Desde tu cuenta de Roblox hasta tu primera intervención: aprende a entrar, entender el rol y participar de forma responsable."};
 export default function Page() {
 return <><PageHero code={"Cómo jugar"} title={"Tu primera"} accent={"partida."} description={"Desde tu cuenta de Roblox hasta tu primera intervención: aprende a entrar, entender el rol y participar de forma responsable."} actions={[
  {
    "label": "Acceder a Roblox",
    "href": "#acceso-roblox",
    "secondary": false
  },
  {
    "label": "Ver guías",
    "href": "/guias",
    "secondary": true
  }
]}/>
 <Section label={"01 / ACCESO"} title={"Accede a la experiencia"} intro={"El acceso se realiza a través de Roblox, no mediante una cuenta independiente de esta web."}><GameAccess/></Section><Section label={"02 / PASO A PASO"} title={"Seis pasos para empezar"}><Cards entries={[
  {
    "id": "roblox",
    "title": "Entra en Roblox",
    "text": "Granada PD forma parte de Roblox, no es un juego independiente. Utiliza tu cuenta de Roblox y accede desde la aplicación oficial o desde la página de la plataforma, según tu dispositivo.",
    "points": [
      "No hay un instalador propio de Granada PD.",
      "No compartas tu contraseña, códigos ni cookies de Roblox."
    ],
    "action": {
      "href": "https://www.roblox.com/",
      "label": "Abrir Roblox"
    }
  },
  {
    "id": "experiencia",
    "title": "Localiza la experiencia",
    "text": "Abre la ficha oficial de Granada PD cuando tengas el enlace confirmado por el equipo. Comprueba el nombre y la identidad del creador antes de pulsar Jugar; no confíes en experiencias que imiten el proyecto.",
    "points": [
      "Si no hay enlace directo disponible, consulta la comunidad.",
      "Comprueba si existen condiciones de acceso comunicadas por el equipo."
    ],
    "action": {
      "href": "/comunidad",
      "label": "Comunidad"
    }
  },
  {
    "id": "normas",
    "title": "Lee las normas",
    "text": "Antes de entrar en una escena, aprende los conceptos de roleplay y las reglas vigentes. No uses información externa para obtener ventajas ni interrumpas el rol de otros.",
    "points": [
      "Respeta las instrucciones de moderación.",
      "Consulta las normas oficiales antes de asumir un rol restringido."
    ],
    "action": {
      "href": "/normativa",
      "label": "Consultar normativa"
    }
  },
  {
    "id": "personaje",
    "title": "Define tu personaje",
    "text": "Decide cómo actuará tu personaje, qué conoce y cuál es su papel. Elige un rol disponible y empieza por situaciones sencillas mientras aprendes la dinámica de la ciudad.",
    "points": [
      "Mantén una identidad coherente.",
      "No inventes permisos o cargos que no tienes."
    ],
    "action": {
      "href": "/guias/inicio",
      "label": "Guía de inicio"
    }
  },
  {
    "id": "controles",
    "title": "Familiarízate con el entorno",
    "text": "Revisa los controles habituales de Roblox y las opciones de la interfaz de la experiencia. Los atajos específicos pueden variar según el dispositivo y la versión.",
    "points": [
      "Comprueba movimiento, cámara y chat.",
      "Lee las instrucciones mostradas dentro del juego."
    ],
    "action": {
      "href": "/guias/controles",
      "label": "Ver controles"
    }
  },
  {
    "id": "primera-sesion",
    "title": "Participa en tu primera escena",
    "text": "Observa cómo interactúan los demás, pregunta fuera de una escena si tienes dudas y colabora con los jugadores que ya están interpretando una situación.",
    "points": [
      "No necesitas forzar una emergencia para participar.",
      "Si ocurre un error, evita repetirlo y prepara un informe."
    ],
    "action": {
      "href": "/soporte",
      "label": "Centro de ayuda"
    }
  }
]}/></Section><Section label={"03 / PREPARACIÓN"} title={"Antes de entrar"}><Checklist items={[
  "Tengo una cuenta de Roblox y puedo acceder a ella.",
  "He comprobado que estoy entrando en la experiencia correcta.",
  "He leído las normas disponibles y entiendo los conceptos de RP.",
  "Sé cómo consultar las guías y pedir ayuda si me bloqueo.",
  "Estoy preparado para respetar el rol de los demás."
]}/></Section><Section label={"04 / DUDAS"} title={"Preguntas frecuentes"}><FAQ items={[
  {
    "q": "¿Tengo que descargar Granada PD?",
    "a": "No. Es una experiencia dentro de Roblox. Solo necesitas el acceso habitual a Roblox compatible con tu dispositivo."
  },
  {
    "q": "¿Necesito solicitar un puesto para jugar?",
    "a": "No confundas las solicitudes del equipo administrativo o de desarrollo con el acceso a la experiencia. Comprueba las condiciones de acceso vigentes en la comunidad."
  },
  {
    "q": "¿Puedo jugar desde móvil?",
    "a": "Roblox tiene versiones móviles, pero la compatibilidad concreta de Granada PD y sus controles debe comprobarse en su ficha."
  },
  {
    "q": "¿Qué hago si no encuentro el juego?",
    "a": "Consulta el enlace de acceso cuando esté disponible en el portal o en los canales oficiales."
  }
]}/></Section>
 </>;
 }
