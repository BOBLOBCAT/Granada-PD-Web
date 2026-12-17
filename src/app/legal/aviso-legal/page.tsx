import type { Metadata } from "next";
 import { PageHero, Section, Notice, NextStep } from "@/components/ui/Editorial";

 export const metadata: Metadata = {title: "Aviso legal", description: "Información básica sobre el carácter del portal y su relación con el juego."};
 export default function Page() {
 return <><PageHero code={"Aviso legal"} title={"Identidad y"} accent={"alcance."} description={"Información básica sobre el carácter del portal y su relación con el juego."} actions={[]}/>
 <Section label={"01 / INFORMACIÓN"} title={"Documento preliminar"}><Notice>Borrador informativo pendiente de revisión y aprobación del responsable. No constituye una política o condiciones definitivas.</Notice><div className="gp-article"><h2>Finalidad</h2><p>Este portal presenta información sobre Granada PD, una experiencia de roleplay en Roblox. No es un servicio público de emergencias ni representa a autoridades reales.</p><h2>Titularidad y contacto</h2><p>Los datos identificativos del responsable del portal y un medio de contacto directo deben ser facilitados por el equipo antes de publicar el aviso definitivo.</p><h2>Servicios externos</h2><p>El acceso al juego, la comunidad y el formulario puede llevar a servicios de terceros sujetos a sus propias condiciones.</p></div></Section><NextStep title={"Más información"} text={"Consulta los recursos disponibles en el centro de ayuda."} actions={[
  {
    "label": "Soporte",
    "href": "/soporte",
    "secondary": false
  }
]}/>
 </>;
 }
