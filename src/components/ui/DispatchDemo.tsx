"use client";
import {useState} from "react";
import {CityMap, RadioWave} from "./EmergencyVisuals";
const channels = [
 {id:"police", number:"01", name:"Policía", call:"Coordinación de escena", text:"Una patrulla llega a una escena de roleplay y comparte el contexto con los demás servicios.", stages:["Aviso ficticio recibido","Unidad en desplazamiento","Escena coordinada"], code:"SEGURIDAD"},
 {id:"medical", number:"02", name:"Sanitarios", call:"Asistencia coordinada", text:"El equipo sanitario participa en una escena de asistencia ficticia, respetando el rol de los demás jugadores.", stages:["Solicitud de asistencia","Contacto con la escena","Continuidad del rol"], code:"ASISTENCIA"},
 {id:"fire", number:"03", name:"Bomberos", call:"Intervención de rescate", text:"Los servicios colaboran en una escena de rescate simulada, compartiendo información y espacio de actuación.", stages:["Aviso de emergencia ficticio","Coordinación de equipos","Escena de rescate"], code:"RESCATE"}
] as const;
export function DispatchDemo(){
 const [active,setActive]=useState(0);
 const [step,setStep]=useState(0);
 const item=channels[active];
 return <div className={`ev-dispatch ev-dispatch--${item.id}`}>
 <div className="ev-header"><span><i/> Central de despacho</span><span>Simulación · No en directo</span></div>
 <div className="ev-dispatch-tabs" role="group" aria-label="Servicio de emergencia">{channels.map((ch,i)=><button type="button" key={ch.id} aria-pressed={i===active} onClick={()=>{setActive(i);setStep(0);}}><small>{ch.number}</small>{ch.name}</button>)}</div>
 <div className="ev-dispatch-map"><CityMap variant="radar" activeStep={step} serviceColor={active===0?"#70b9ff":active===1?"#75d8bc":"#ff7979"}/><div className="ev-dispatch-badge"><i/>{item.code}</div></div>
 <div className="ev-dispatch-info" aria-live="polite"><div key={`${item.id}-${step}`} className="ev-dispatch-message"><small>Escenario de roleplay · {item.number}</small><h3>{item.call}</h3><p>{item.text}</p><p className="ev-current-stage">{item.stages[step]}</p></div><RadioWave/></div>
 <div className="ev-dispatch-steps">{item.stages.map((s,i)=><button type="button" key={s} onClick={()=>setStep(i)} aria-pressed={step===i} className={i<=step?"is-reached":""}><span>{String(i+1).padStart(2,"0")}</span>{s}</button>)}</div>
 <div className="ev-dispatch-bottom"><span>Etapa {step+1} de {item.stages.length}</span><button type="button" onClick={()=>setStep((step+1)%item.stages.length)}>{step===item.stages.length-1?"Reiniciar escena":"Siguiente etapa"} <span aria-hidden="true">→</span></button></div>
 </div>;
}
