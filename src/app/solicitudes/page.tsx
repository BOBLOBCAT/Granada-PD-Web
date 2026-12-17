import type { Metadata } from "next";
 import { PageHero, Section, Cards, FAQ, Notice, ActionLink } from "@/components/ui/Editorial";
 import {siteConfig} from "@/config/site"; import {Checklist} from "@/components/ui/Interactive";
 export const metadata: Metadata = {title: "Solicitudes", description: "Explora las vías de colaboración del proyecto: administración, desarrollo y entrega de trabajos para quienes ya forman parte del departamento."};
 export default function Page() {
 return <><PageHero code={"Solicitudes"} title={"Construye"} accent={"Granada PD."} description={"Explora las vías de colaboración del proyecto: administración, desarrollo y entrega de trabajos para quienes ya forman parte del departamento."} actions={[
  {
    "label": "Ver categorías",
    "href": "#admin",
    "secondary": false
  },
  {
    "label": "Ir al formulario",
    "href": "#formulario",
    "secondary": true
  }
]}/>
 <Section label={"01 / CATEGORÍAS"} title={"Elige cómo contribuir"}><Cards entries={[
  {
    "id": "admin",
    "title": "Equipo administrativo",
    "text": "La vía de acceso como Funcionario en Prácticas permite presentar una candidatura para colaborar en la gestión del proyecto y la convivencia. El formulario original consta de nueve secciones.",
    "points": [
      "Prepara tu experiencia previa en comunidades.",
      "Explica cómo resolverías desacuerdos de forma imparcial.",
      "Comprueba los requisitos indicados en el propio formulario."
    ]
  },
  {
    "id": "dev",
    "title": "Departamento de desarrollo",
    "text": "Si quieres contribuir a la construcción o evolución de la experiencia, presenta tus capacidades en construcción, sistemas, modelado, texturas, animación o interfaces. El formulario original consta de ocho secciones.",
    "points": [
      "Incluye ejemplos de trabajos propios si puedes compartirlos.",
      "Explica tu especialidad y disponibilidad.",
      "No adjuntes credenciales ni código privado."
    ]
  },
  {
    "id": "delivery",
    "title": "Entrega de trabajo",
    "text": "Categoría exclusiva para desarrolladores admitidos. Utilízala para entregar un encargo concreto según las instrucciones del equipo. El formulario original consta de cuatro secciones.",
    "points": [
      "Identifica el encargo y lo que has completado.",
      "Incluye instrucciones o limitaciones relevantes.",
      "Presenta una entrega por cada encargo."
    ]
  }
].map(e=>({...e,action:{label:"Abrir formulario",href:siteConfig.links.applications}}))}/><Notice>Las tres categorías utilizan el mismo formulario externo configurado en el proyecto. Selecciona allí la opción correspondiente. No se presupone que una candidatura implique admisión automática.</Notice></Section><Section label={"02 / PREPARACIÓN"} title={"Antes de enviar"}><Checklist items={[
  "He elegido la categoría que corresponde a mi situación.",
  "He leído las instrucciones del formulario.",
  "Tengo preparados los datos y ejemplos pertinentes.",
  "He revisado mis respuestas antes de enviarlas."
]}/></Section><Section label={"03 / FORMULARIO"} title={"Presenta tu solicitud"} id="formulario"><div className="gp-next"><div><p className="gp-kicker">GOOGLE APPS SCRIPT</p><h2>Formulario del proyecto</h2><p>El enlace se abre en una pestaña independiente. La recepción y revisión de solicitudes dependen del servicio externo.</p></div><ActionLink label="Abrir formulario" href={siteConfig.links.applications}/></div></Section><Section label={"04 / FAQ"} title={"Preguntas frecuentes"}><FAQ items={[
  {
    "q": "¿Puedo enviar una entrega si aún no soy desarrollador?",
    "a": "La categoría de entrega está reservada a desarrolladores admitidos."
  },
  {
    "q": "¿Cuánto tarda una respuesta?",
    "a": "No hay un plazo de respuesta confirmado. Consulta las indicaciones del equipo."
  },
  {
    "q": "¿Dónde gestiono una solicitud ya enviada?",
    "a": "Usa las instrucciones del formulario o el canal de contacto que indique el equipo."
  }
]}/></Section>
 </>;
 }
