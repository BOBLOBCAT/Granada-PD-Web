import type { Metadata } from "next";
 import { PageHero, Section, Notice, NextStep } from "@/components/ui/Editorial";

 export const metadata: Metadata = {title: "Términos y condiciones", description: "Orientación preliminar para acceder a la web y a los recursos de Granada PD."};
 export default function Page() {
 return <><PageHero code={"Términos y condiciones"} title={"Uso del"} accent={"portal."} description={"Orientación preliminar para acceder a la web y a los recursos de Granada PD."} actions={[]}/>
 <Section label={"01 / INFORMACIÓN"} title={"Documento preliminar"}><Notice>Borrador informativo pendiente de revisión y aprobación del responsable. No constituye una política o condiciones definitivas.</Notice><div className="gp-article"><h2>Uso responsable</h2><p>El portal está destinado a consultar información y recursos relacionados con el proyecto. Utiliza los servicios respetando los derechos de otros usuarios y las instrucciones correspondientes.</p><h2>Acceso a Roblox</h2><p>La experiencia utiliza Roblox. Su uso está sujeto a las condiciones de la plataforma, además de las reglas que el proyecto publique oficialmente.</p><h2>Solicitudes y disponibilidad</h2><p>El envío de una candidatura no garantiza la admisión. La disponibilidad de servicios y el contenido del juego pueden variar. Los términos definitivos requieren aprobación del responsable del proyecto.</p></div></Section><NextStep title={"Más información"} text={"Consulta los recursos disponibles en el centro de ayuda."} actions={[
  {
    "label": "Soporte",
    "href": "/soporte",
    "secondary": false
  }
]}/>
 </>;
 }
