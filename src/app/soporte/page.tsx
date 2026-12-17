import type { Metadata } from "next";
 import { PageHero, Section, FAQ, Notice } from "@/components/ui/Editorial";
 import {SearchCards} from "@/components/ui/Interactive"; import {ReportBuilder} from "@/components/ui/ReportBuilder";
 export const metadata: Metadata = {title: "Soporte", description: "Encuentra respuestas, identifica el tipo de incidencia y prepara la información necesaria para que el equipo pueda entender qué está ocurriendo."};
 export default function Page() {
 return <><PageHero code={"Soporte"} title={"Estamos para"} accent={"ayudarte."} description={"Encuentra respuestas, identifica el tipo de incidencia y prepara la información necesaria para que el equipo pueda entender qué está ocurriendo."} actions={[
  {
    "label": "Preparar reporte",
    "href": "#reporte",
    "secondary": false
  },
  {
    "label": "Estado del servicio",
    "href": "/estado",
    "secondary": true
  }
]}/>
 <Section label={"01 / CENTRO DE AYUDA"} title={"Busca una solución"}><SearchCards entries={[
  {
    "id": "technical",
    "title": "Conexión y rendimiento",
    "text": "Si Roblox se desconecta o funciona con lentitud, revisa tu conexión, cierra aplicaciones que consuman recursos y prueba ajustar la calidad gráfica. Comprueba si el problema sucede también en otras experiencias.",
    "points": [
      "Indica dispositivo, mensaje de error y momento de la incidencia."
    ],
    "action": {
      "href": "/estado",
      "label": "Consultar estado"
    },
    "tag": "Técnico"
  },
  {
    "id": "access",
    "title": "Acceso a la experiencia",
    "text": "Comprueba que has iniciado sesión en Roblox y que utilizas la ficha correcta de Granada PD. Si el acceso está restringido, revisa los requisitos anunciados por el equipo.",
    "points": [
      "No uses enlaces no oficiales ni entregues credenciales."
    ],
    "action": {
      "href": "/como-jugar",
      "label": "Guía de acceso"
    },
    "tag": "Acceso"
  },
  {
    "id": "account",
    "title": "Cuenta y seguridad",
    "text": "La cuenta de Roblox se gestiona desde Roblox. Si has perdido acceso o sospechas que ha sido comprometida, utiliza sus canales de recuperación y activa medidas de protección.",
    "points": [
      "Nunca incluyas contraseña ni códigos en un reporte."
    ],
    "action": {
      "href": "https://www.roblox.com/support",
      "label": "Soporte de Roblox"
    },
    "tag": "Cuenta"
  },
  {
    "id": "gameplay",
    "title": "Controles y roleplay",
    "text": "Revisa las instrucciones de la interfaz y las guías. Si desconoces cómo actuar en una situación, pregunta de forma respetuosa antes de interrumpir una escena.",
    "points": [
      "Describe qué acción intentabas realizar."
    ],
    "action": {
      "href": "/guias",
      "label": "Consultar guías"
    },
    "tag": "Juego"
  },
  {
    "id": "bugs",
    "title": "Errores del juego",
    "text": "Anota qué ocurrió, qué esperabas que sucediera y cómo reproducir el problema. Si es posible, adjunta evidencia no sensible cuando contactes con el equipo.",
    "points": [
      "No aproveches el error ni lo difundas para facilitar abusos."
    ],
    "action": {
      "href": "#reporte",
      "label": "Preparar reporte"
    },
    "tag": "Técnico"
  },
  {
    "id": "players",
    "title": "Incidencias con jugadores",
    "text": "Describe las acciones que observaste, el contexto de la escena y los usuarios implicados. No organices represalias ni publiques datos personales.",
    "points": [
      "Conserva únicamente pruebas pertinentes."
    ],
    "action": {
      "href": "#reporte",
      "label": "Preparar reporte"
    },
    "tag": "Convivencia"
  },
  {
    "id": "sanctions",
    "title": "Revisión de sanciones",
    "text": "Si consideras que una medida debe revisarse, identifica la decisión, explica los hechos y aporta pruebas. Utiliza el procedimiento que indique el equipo.",
    "points": [
      "No evadas sanciones con cuentas alternativas."
    ],
    "action": {
      "href": "/guias/sanciones",
      "label": "Guía de apelación"
    },
    "tag": "Convivencia"
  },
  {
    "id": "discord",
    "title": "Discord y comunidad",
    "text": "Si no encuentras un canal o tienes dudas sobre los roles, consulta las instrucciones de la comunidad y evita aceptar invitaciones que suplanten al proyecto.",
    "points": [
      "El enlace oficial se mostrará cuando esté configurado."
    ],
    "action": {
      "href": "/comunidad",
      "label": "Comunidad"
    },
    "tag": "Comunidad"
  },
  {
    "id": "other",
    "title": "Otras consultas",
    "text": "Si tu duda no encaja en otra categoría, resume lo que necesitas, los pasos que ya has probado y el resultado que esperas.",
    "points": [
      "No es necesario incluir información personal."
    ],
    "action": {
      "href": "#reporte",
      "label": "Preparar consulta"
    },
    "tag": "General"
  }
]}/></Section><Section label={"02 / ASISTENCIA"} title={"Prepara tu reporte"} id="reporte"><Notice>Este formulario genera un reporte en tu navegador. No lo envía al equipo ni crea un ticket. Puedes copiarlo o descargarlo y entregarlo por el canal oficial que corresponda. No introduzcas contraseñas, códigos ni datos personales.</Notice><ReportBuilder/></Section><Section label={"03 / FAQ"} title={"Dudas frecuentes"}><FAQ items={[
  {
    "q": "¿El reporte se envía automáticamente?",
    "a": "No. El portal no tiene conectado un sistema de tickets. Debes compartir el texto por un canal oficial."
  },
  {
    "q": "¿Qué información es útil para un error?",
    "a": "Dispositivo, mensaje de error, contexto, pasos para reproducirlo y resultado esperado."
  },
  {
    "q": "¿Podéis recuperar mi cuenta de Roblox?",
    "a": "No. La recuperación de credenciales corresponde a Roblox; usa su soporte oficial."
  }
]}/></Section>
 </>;
 }
