import type { Metadata } from "next";
 import { PageHero, Section, Notice, NextStep } from "@/components/ui/Editorial";
 import {news} from "@/content/portal"; import {SearchCards} from "@/components/ui/Interactive";
 export const metadata: Metadata = {title: "Noticias", description: "Consulta información del portal y encuentra el espacio destinado a comunicados, novedades y anuncios de Granada PD."};
 export default function Page() {
 return <><PageHero code={"Noticias"} title={"El tablón"} accent={"del proyecto."} description={"Consulta información del portal y encuentra el espacio destinado a comunicados, novedades y anuncios de Granada PD."} actions={[
  {
    "label": "Ver parches",
    "href": "/parches",
    "secondary": false
  },
  {
    "label": "Comunidad",
    "href": "/comunidad",
    "secondary": true
  }
]}/>
 <Section label={"01 / TABLÓN"} title={"Información y recursos"}><SearchCards entries={news.map(n=>({id:n.slug,title:n.title,text:n.summary,tag:n.tag,action:{label:"Leer más",href:`/noticias/${n.slug}`}}))}/><Notice>Estas entradas son información editorial del portal, no anuncios fechados ni novedades confirmadas del juego. Los comunicados oficiales se incorporarán cuando el equipo los facilite.</Notice></Section><NextStep title={"Cambios de la experiencia"} text={"Consulta el registro de versiones para distinguir novedades del juego de la información de la web."} actions={[
  {
    "label": "Notas de parche",
    "href": "/parches",
    "secondary": false
  }
]}/>
 </>;
 }
