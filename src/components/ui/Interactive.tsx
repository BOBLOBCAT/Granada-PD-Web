"use client";
import {useState} from "react";
import {Cards, type Entry} from "./Editorial";

export function Checklist({items}:{items:string[]}){
 const [checked,setChecked]=useState<number[]>([]);
 return <div><p className="gp-result" aria-live="polite">{checked.length} / {items.length} pasos completados</p><div className="gp-progress" role="progressbar" aria-label="Preparación" aria-valuenow={checked.length} aria-valuemax={items.length} aria-valuemin={0}><div style={{width:`${checked.length/items.length*100}%`}}/></div><div className="gp-checklist">{items.map((item,i)=><label key={item}><input type="checkbox" checked={checked.includes(i)} onChange={e=>setChecked(prev=>e.target.checked?[...prev,i]:prev.filter(x=>x!==i))}/>{item}</label>)}</div><div className="gp-actions"><button className="gp-button gp-button--secondary" type="button" onClick={()=>setChecked([])}>Reiniciar lista</button></div></div>;
}
export function SearchCards({entries,placeholder="Buscar por título o contenido…"}:{entries:Entry[];placeholder?:string}){
 const [query,setQuery]=useState("");const [tag,setTag]=useState("Todas");
 const normalize=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
 const tags=["Todas",...new Set(entries.map(e=>e.tag).filter((t):t is string=>Boolean(t)))];
 const filtered=entries.filter(e=>(tag==="Todas"||e.tag===tag)&&normalize([e.title,e.text,e.tag,...(e.points??[])].join(" ")).includes(normalize(query.trim())));
 return <><label className="gp-result" htmlFor="gp-search">Buscar contenido</label><input id="gp-search" className="gp-search" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={placeholder}/><div className="gp-filter" aria-label="Filtrar por categoría">{tags.map(t=><button key={t} type="button" aria-pressed={t===tag} onClick={()=>setTag(t)}>{t}</button>)}</div><p className="gp-result" aria-live="polite">{filtered.length} resultados</p>{filtered.length?<Cards entries={filtered}/>:<div className="gp-notice">No se han encontrado resultados. Prueba otra búsqueda o restablece los filtros.</div>}<div className="gp-actions"><button type="button" className="gp-button gp-button--secondary" onClick={()=>{setTag("Todas");setQuery("");}}>Restablecer filtros</button></div></>;
}
