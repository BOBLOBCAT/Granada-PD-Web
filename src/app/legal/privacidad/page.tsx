import type { Metadata } from "next";
 import { PageHero, Section, Notice, NextStep } from "@/components/ui/Editorial";

 export const metadata: Metadata = {title: "Privacidad", description: "Información preliminar sobre las funciones del portal y los servicios externos."};
 export default function Page() {
 return <><PageHero code={"Privacidad"} title={"Tus datos,"} accent={"tu control."} description={"Información preliminar sobre las funciones del portal y los servicios externos."} actions={[]}/>
 <Section label={"01 / INFORMACIÓN"} title={"Documento preliminar"}><Notice>Borrador informativo pendiente de revisión y aprobación del responsable. No constituye una política o condiciones definitivas.</Notice><div className="gp-article"><h2>Reporte local</h2><p>El generador de reportes de esta versión procesa los campos en la memoria del navegador y permite copiarlos o descargarlos. No incluye una función de envío de tickets.</p><h2>Formularios externos</h2><p>La solicitud abre un servicio de Google Apps Script. Antes de enviar información, consulta las condiciones y la información de privacidad que facilite su responsable.</p><h2>Información pendiente</h2><p>El responsable del portal debe confirmar el alojamiento, registros técnicos, tratamientos, plazos, destinatarios y canales de ejercicio de derechos antes de publicar una política definitiva.</p></div></Section><NextStep title={"Más información"} text={"Consulta los recursos disponibles en el centro de ayuda."} actions={[
  {
    "label": "Soporte",
    "href": "/soporte",
    "secondary": false
  }
]}/>
 </>;
 }
