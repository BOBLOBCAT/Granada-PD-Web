import {news} from "@/content/portal";
import {Section,Cards,ActionLink} from "@/components/ui/Editorial";
export function LatestNews(){return <Section label="04 / TABLÓN" title="Al día con el proyecto" intro="Recursos y orientación del portal. Los anuncios oficiales del juego se incorporarán cuando el equipo los facilite."><Cards entries={news.map(n=>({id:n.slug,title:n.title,text:n.summary,tag:n.tag,action:{label:"Leer más",href:`/noticias/${n.slug}`}}))}/><div className="gp-actions"><ActionLink label="Ver tablón completo" href="/noticias" secondary/></div></Section>}
