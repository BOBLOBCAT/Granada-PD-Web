import type { Metadata } from "next";
 import { PageHero, Section, NextStep } from "@/components/ui/Editorial";
 import {guides} from "@/content/portal"; import {SearchCards} from "@/components/ui/Interactive";
 export const metadata: Metadata = {title: "Guías", description: "Documentación de orientación para jugadores nuevos y veteranos: aprende los fundamentos del roleplay, los controles y la colaboración entre servicios."};
 export default function Page() {
 return <><PageHero code={"Guías"} title={"Centro de"} accent={"conocimiento."} description={"Documentación de orientación para jugadores nuevos y veteranos: aprende los fundamentos del roleplay, los controles y la colaboración entre servicios."} actions={[
  {
    "label": "Primeros pasos",
    "href": "/guias/inicio",
    "secondary": false
  },
  {
    "label": "Cómo jugar",
    "href": "/como-jugar",
    "secondary": true
  }
]}/>
 <Section label={"01 / BIBLIOTECA"} title={"Encuentra tu guía"} intro={"Busca por palabras o filtra por tema. Las guías son orientativas y no sustituyen las reglas oficiales."}><SearchCards entries={guides.map(g=>({id:g.slug,title:g.title,text:g.summary,tag:g.tag,action:{label:"Leer guía",href:`/guias/${g.slug}`}}))}/></Section><NextStep title={"¿No encuentras lo que buscas?"} text={"Consulta el centro de ayuda y prepara una descripción de tu duda."} actions={[
  {
    "label": "Centro de ayuda",
    "href": "/soporte",
    "secondary": false
  }
]}/>
 </>;
 }
