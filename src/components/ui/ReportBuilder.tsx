"use client";
import {useState} from "react";
import {siteConfig} from "@/config/site";
import {ActionLink} from "./Editorial";
export function ReportBuilder(){
 const [category,setCategory]=useState("technical");
 const [username,setUsername]=useState("");
 const [subject,setSubject]=useState("");
 const [context,setContext]=useState("");
 const [steps,setSteps]=useState("");
 const [feedback,setFeedback]=useState("");
 const [report,setReport]=useState("");
 const build=()=>["GRANADA PD — Consulta de soporte",`Categoría: ${siteConfig.supportCategories.find(c=>c.id===category)?.name??category}`,`Usuario de Roblox: ${username.trim()||"No indicado"}`,`Asunto: ${subject.trim()}`,`Descripción: ${context.trim()}`,`Pasos / contexto: ${steps.trim()||"No indicado"}`].join("\n");
 return <><form className="gp-form" onSubmit={e=>{e.preventDefault();if(!subject.trim()||!context.trim()){setFeedback("Completa el asunto y la descripción.");return;}setReport(build());setFeedback("Reporte preparado. No se ha enviado.");}}>
 <div className="gp-form-row"><label>Categoría<select value={category} onChange={e=>setCategory(e.target.value)}>{siteConfig.supportCategories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label><label>Usuario de Roblox (opcional)<input value={username} maxLength={50} onChange={e=>setUsername(e.target.value)} placeholder="Nombre de usuario"/></label></div>
 <label>Asunto<input required maxLength={100} value={subject} onChange={e=>setSubject(e.target.value)} placeholder="Resume la incidencia"/></label>
 <label>Descripción<textarea required maxLength={3000} value={context} onChange={e=>setContext(e.target.value)} placeholder="Qué ocurrió, cuándo y qué esperabas que pasara"/></label>
 <label>Pasos o información adicional<textarea maxLength={2000} value={steps} onChange={e=>setSteps(e.target.value)} placeholder="Cómo reproducirlo, mensajes de error, contexto de la escena"/></label>
 <div className="gp-actions"><button className="gp-button" type="submit">Preparar reporte <span>→</span></button><button type="button" className="gp-button gp-button--secondary" onClick={()=>{setCategory("technical");setUsername("");setSubject("");setContext("");setSteps("");setReport("");setFeedback("");}}>Limpiar</button></div></form>
 {report&&<div className="gp-form" style={{marginTop:24}}><label>Reporte generado<textarea readOnly value={report}/></label><div className="gp-actions"><button type="button" className="gp-button" onClick={async()=>{try{await navigator.clipboard.writeText(report);setFeedback("Reporte copiado. Aún no se ha enviado.");}catch{setFeedback("No se pudo copiar automáticamente. Selecciona el texto y cópialo manualmente.");}}}>Copiar reporte</button><button type="button" className="gp-button gp-button--secondary" onClick={()=>{const url=URL.createObjectURL(new Blob([report],{type:"text/plain;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="granada-pd-reporte.txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);setFeedback("Archivo preparado para descargar. No se ha enviado.");}}>Descargar TXT</button><ActionLink label="Comunidad" href="/comunidad" secondary/></div></div>}
 <p className="gp-result" role="status" style={{marginTop:16}}>{feedback}</p></>;
}
