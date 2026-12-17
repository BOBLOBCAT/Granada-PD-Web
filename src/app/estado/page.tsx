import type { Metadata } from "next";
 import { PageHero, Section, FAQ, ActionLink } from "@/components/ui/Editorial";
 import {siteConfig} from "@/config/site";
 export const metadata: Metadata = {title: "Estado del servicio", description: "Consulta qué servicios tienen una fuente de información configurada y dónde comprobar incidencias. No se muestran estados inventados ni métricas simuladas."};
 export default function Page() {
 return <><PageHero code={"Estado del servicio"} title={"Información"} accent={"de servicio."} description={"Consulta qué servicios tienen una fuente de información configurada y dónde comprobar incidencias. No se muestran estados inventados ni métricas simuladas."} actions={[
  {
    "label": "Estado de Roblox",
    "href": "https://status.roblox.com/",
    "secondary": false
  },
  {
    "label": "Soporte",
    "href": "/soporte",
    "secondary": true
  }
]}/>
 <Section label={"01 / SERVICIOS"} title={"Disponibilidad y fuentes"}><div className="gp-status">{[
 {title:"Experiencia de Roblox",description:"La disponibilidad real de Granada PD requiere una fuente de datos oficial.",status:"Sin monitorización"},
 {title:"Roblox",description:"Consulta la página de estado de la plataforma para incidencias generales.",status:"Consultar fuente"},
 {title:"Discord",description:siteConfig.links.discord?"Invitación configurada; disponibilidad no verificada.":"Invitación oficial no configurada.",status:"Sin monitorización"},
 {title:"Solicitudes",description:"Enlace de Apps Script configurado; no se ha comprobado su disponibilidad.",status:"Sin monitorización"},
 {title:"Portal web",description:"Si estás leyendo esta página, el contenido se ha cargado; no equivale a monitorización global.",status:"Sin métricas"}
 ].map(s=><div className="gp-status-row" key={s.title}><div><h3>{s.title}</h3><p>{s.description}</p></div><span className="gp-status-tag">{s.status}</span></div>)}</div><div className="gp-actions"><ActionLink label="Estado de Roblox" href="https://status.roblox.com/"/>{siteConfig.links.status&&<ActionLink label="Estado del proyecto" href={siteConfig.links.status} secondary/>}<ActionLink label="Reportar problema" href="/soporte#reporte" secondary/></div></Section><Section label={"02 / INCIDENCIAS"} title={"Cómo actuar"}><FAQ items={[
  {
    "q": "Roblox funciona, pero Granada PD no carga.",
    "a": "Comprueba la ficha de la experiencia, el mensaje de error y las novedades del proyecto. Si persiste, prepara un reporte."
  },
  {
    "q": "¿Se ha caído el servidor?",
    "a": "Esta web no dispone de monitorización en tiempo real. No podemos confirmar una caída sin una fuente oficial."
  }
]}/></Section>
 </>;
 }
