import type {Metadata} from "next";
import {notFound, redirect} from "next/navigation";
import {PageHero,Section,NextStep,Notice} from "@/components/ui/Editorial";
import {news} from "@/content/portal";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return news.map(item=>({slug:item.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params; const item=news.find(x=>x.slug===slug);return item?{title:item.title,description:item.summary}:{title:"No encontrado"};}
export default async function Detail({params}:Props){const {slug}=await params; const aliases: Record<string,string> = {"demo-bienvenida":"portal-granada-pd","demo-próximamente":"novedades-del-proyecto","demo-comunidad":"participar-en-la-comunidad"}; if(Object.prototype.hasOwnProperty.call(aliases,slug)) redirect(`/noticias/${aliases[slug]}`); const item=news.find(x=>x.slug===slug);if(!item)notFound();
return <><PageHero scene="article" code="Noticias" title={item.title} accent={item.tag} description={item.summary} actions={[{label:"Volver al índice",href:"/noticias",secondary:true}]}/>
<Section label="01 / LECTURA" title="Acerca de esta sección"><div className="gp-article">
<p>{item.text}</p>
<Notice>Información del portal; no constituye un anuncio de actualización del juego.</Notice></div></Section>
<NextStep title="Continúa explorando" text="Encuentra más recursos para tu experiencia en Granada PD." actions={[{label:"Más información",href:item.href},{label:"Soporte",href:"/soporte",secondary:true}]}/></>;
}
