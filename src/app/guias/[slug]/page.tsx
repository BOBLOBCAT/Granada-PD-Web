import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {PageHero,Section,NextStep,Notice} from "@/components/ui/Editorial";
import {guides} from "@/content/portal";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return guides.map(item=>({slug:item.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params; const item=guides.find(x=>x.slug===slug);return item?{title:item.title,description:item.summary}:{title:"No encontrado"};}
export default async function Detail({params}:Props){const {slug}=await params; const item=guides.find(x=>x.slug===slug);if(!item)notFound();
return <><PageHero scene="guide" code="Guías" title={item.title} accent={item.tag} description={item.summary} actions={[{label:"Volver al índice",href:"/guias",secondary:true}]}/>
<Section label="01 / LECTURA" title="Información práctica"><div className="gp-article">
{item.sections.map(s=><section key={s.title}><h2>{s.title}</h2><p>{s.text}</p></section>)}
<Notice>Orientación general de roleplay. Las instrucciones y normativa del equipo tienen prioridad.</Notice></div></Section>
<NextStep title="Continúa explorando" text="Encuentra más recursos para tu experiencia en Granada PD." actions={[{label:"Todas las guías",href:"/guias"},{label:"Soporte",href:"/soporte",secondary:true}]}/></>;
}
