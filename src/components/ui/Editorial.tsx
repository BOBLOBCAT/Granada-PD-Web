import Link from "next/link";
import type { ReactNode } from "react";
import { SceneArt, sceneFor, type Scene } from "./EmergencyVisuals";

export type Action = { label: string; href: string; secondary?: boolean };
export type Entry = { id: string; title: string; text: string; points?: string[]; action?: Action; tag?: string };
export function ActionLink({label, href, secondary}: Action) {
  const cls = `gp-button ${secondary ? "gp-button--secondary" : ""}`;
  return href.startsWith("https://") ? <a className={cls} href={href} target="_blank" rel="noopener noreferrer">{label}<span aria-hidden="true">↗</span></a> :
    <Link className={cls} href={href}>{label}<span aria-hidden="true">→</span></Link>;
}
export function PageHero({code, title, accent, description, actions = [], meta = "Roblox · Roleplay", scene}: {code:string; title:string; accent:string; description:string; actions?:Action[]; meta?:string; scene?:Scene}) {
  const visual = scene ?? sceneFor(code);
  return <section className={`gp-hero ev-hero ev-hero--${visual}`}><div className="ev-ambient" aria-hidden="true"/><div className="gp-wrap gp-hero-inner">
    <div className="gp-breadcrumb"><Link href="/">Inicio</Link><span>/</span><span>{code}</span></div>
    <div className="gp-hero-layout"><div className="ev-hero-copy"><p className="gp-kicker">{code}</p><h1>{title} <em>{accent}</em></h1><p className="gp-lead">{description}</p>
    {actions.length > 0 && <div className="gp-actions">{actions.map(a => <ActionLink key={a.href} {...a}/>)}</div>}</div>
    <SceneArt scene={visual}/></div>
    <div className="gp-hero-strip"><span>Granada PD</span><span>{meta}</span><span>Experiencia ficticia</span></div>
  </div></section>;
}
export function Section({id, label, title, intro, children}: {id?:string; label:string; title:string; intro?:string; children:ReactNode}) {
  return <section id={id} className="gp-section"><div className="gp-wrap"><div className="gp-section-head"><p className="gp-kicker">{label}</p><h2>{title}</h2>{intro && <p>{intro}</p>}</div>{children}</div></section>;
}
export function Cards({entries}: {entries:Entry[]}) {
  return <div className="gp-grid">{entries.map((e,i)=><article id={e.id} key={e.id} className="gp-card"><div className="gp-card-top"><span>{String(i+1).padStart(2,"0")}</span><span>{e.tag ?? "Información"}</span></div><h3>{e.title}</h3><p>{e.text}</p>{e.points && <ul className="gp-points">{e.points.map(p=><li key={p}>{p}</li>)}</ul>}{e.action && <div className="gp-card-action"><ActionLink {...e.action} secondary/></div>}</article>)}</div>;
}
export function Contents({entries}: {entries:Entry[]}) {
  return <nav className="gp-index" aria-label="Contenido de la página">{entries.map(e=><Link key={e.id} href={`#${e.id}`}>{e.title}<span aria-hidden="true">↘</span></Link>)}</nav>;
}
export function FAQ({items}: {items:{q:string;a:string}[]}) {
  return <div className="gp-faq">{items.map((item,i)=><details key={item.q}><summary><span className="gp-faq-number">{String(i+1).padStart(2,"0")}</span>{item.q}<span className="gp-plus" aria-hidden="true">+</span></summary><p>{item.a}</p></details>)}</div>;
}
export function Notice({children}: {children:ReactNode}) {return <aside className="gp-notice"><span aria-hidden="true">!</span><div>{children}</div></aside>;}
export function NextStep({title,text,actions}:{title:string;text:string;actions:Action[]}) {
  return <section className="gp-section"><div className="gp-wrap"><div className="gp-next"><div><p className="gp-kicker">Siguiente paso</p><h2>{title}</h2><p>{text}</p></div><div className="gp-actions">{actions.map(a=><ActionLink key={a.href} {...a}/>)}</div></div></div></section>;
}
