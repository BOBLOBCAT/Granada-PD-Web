"use client";

import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import type {WorldHandle} from "./cinematicWorld";

const chapters=[
 {id:"01",label:"La ciudad",eyebrow:"GRANADA / 00:01",title:"La ciudad\nno duerme.",body:"Cada calle es el comienzo de una historia. En Granada PD, la ciudad es un escenario compartido.",side:"left"},
 {id:"02",label:"El aviso",eyebrow:"DESPACHO / 00:02",title:"Una llamada.\nUn destino.",body:"La coordinación entre jugadores transforma un aviso ficticio en una escena de roleplay.",side:"right"},
 {id:"03",label:"En ruta",eyebrow:"MOVILIZACIÓN / 00:03",title:"El camino\nes parte del rol.",body:"Interpreta tu papel y comparte el recorrido con los demás servicios.",side:"left"},
 {id:"04",label:"La llegada",eyebrow:"ESCENA / 00:04",title:"Todo cambia\nal llegar.",body:"Respeta el contexto de la escena, comunica y colabora con el resto de jugadores.",side:"right"},
 {id:"05",label:"Dentro",eyebrow:"ASISTENCIA / 00:05",title:"Detrás de\ncada puerta.",body:"El valor de la experiencia está en las historias que construís juntos, no en ganar una intervención.",side:"left"},
 {id:"06",label:"Tu historia",eyebrow:"FIN DE LA SECUENCIA",title:"Ahora,\ntu turno.",body:"Descubre los servicios de Granada PD y empieza tu propia historia en Roblox.",side:"right"}
] as const;
export function CinematicJourney(){
 const section=useRef<HTMLElement>(null),stage=useRef<HTMLDivElement>(null),canvasHost=useRef<HTMLDivElement>(null),progressBar=useRef<HTMLDivElement>(null);
 const [active,setActive]=useState(0),[mode,setMode]=useState<"loading"|"ready"|"fallback">("loading"),[motion,setMotion]=useState(true);
 const [paused,setPaused]=useState(false);
 const stopped=useRef(false), reduced=useRef(false);
 useEffect(()=>{stopped.current=paused},[paused]);
 useEffect(()=>{
  const root=section.current, host=canvasHost.current, viewport=stage.current;
  if(!root||!host||!viewport)return;
  const mq=window.matchMedia("(prefers-reduced-motion: reduce)");
  let world:WorldHandle|undefined,disposed=false,frame=0,visible=false,progress=0,display=0,previous=-1,clock=0,last=0;
  let pageVisible=!document.hidden;
  function refreshMotion(){reduced.current=mq.matches;setMotion(!mq.matches); if(mq.matches){stopFrame();world?.dispose();world=undefined;setMode("fallback");}}
  refreshMotion();mq.addEventListener("change",refreshMotion);
  function readProgress(){
   const rect=root!.getBoundingClientRect();
   const length=Math.max(1,root!.offsetHeight-viewport!.offsetHeight);
   progress=Math.max(0,Math.min(1,-rect.top/length));
   const position=progress*(chapters.length-1);
   let index=previous<0?Math.round(position):previous;
   // Small hysteresis prevents trackpad jitter from toggling two chapters.
   while(index<chapters.length-1&&position>index+.57)index++;
   while(index>0&&position<index-.57)index--;
   if(previous!==index){previous=index;setActive(index);}
   if(progressBar.current)progressBar.current.style.transform=`scaleX(${progress})`;
   viewport!.style.setProperty("--cj-progress",String(progress));
  }
  function stopFrame(){if(frame){cancelAnimationFrame(frame);frame=0;}}
  function tick(now:number){
   frame=0;if(disposed||!visible||!pageVisible)return;
   const dt=last?Math.min((now-last)/1000,.05):0;last=now;
   display+=(progress-display)*(1-Math.exp(-dt*7));
   if(!stopped.current)clock+=dt;
   world?.render(display,clock);
   frame=requestAnimationFrame(tick);
  }
  function wake(){if(!frame&&visible&&pageVisible&&!disposed&&world){last=0;frame=requestAnimationFrame(tick);}}
  let loading=false;
  async function ensureWorld(){
   if(disposed||world||loading||mq.matches)return;
   loading=true;
   try{
    const {createCinematicWorld}=await import("./cinematicWorld");
    if(disposed||mq.matches)return;
    world=createCinematicWorld(host!);
    display=progress;world.render(display,clock);setMode("ready");wake();
   }catch(error){world?.dispose();world=undefined;if(!disposed){console.warn("Granada PD: cinematic renderer unavailable",error);setMode("fallback");}}
   finally{loading=false;}
  }
  const observer=new IntersectionObserver(entries=>{
   visible=entries.some(e=>e.isIntersecting);
   if(visible){readProgress();void ensureWorld();wake();}else stopFrame();
  },{rootMargin:"200px 0px"});
  observer.observe(root);
  function visibility(){pageVisible=!document.hidden;if(pageVisible)wake();else stopFrame();}
  function onMotion(){if(!mq.matches&&visible){setMode("loading");void ensureWorld();}}
  mq.addEventListener("change",onMotion);
  window.addEventListener("scroll",readProgress,{passive:true});
  window.addEventListener("resize",readProgress);
  document.addEventListener("visibilitychange",visibility);
  readProgress();
  return()=>{disposed=true;stopFrame();observer.disconnect();world?.dispose();mq.removeEventListener("change",refreshMotion);mq.removeEventListener("change",onMotion);window.removeEventListener("scroll",readProgress);window.removeEventListener("resize",readProgress);document.removeEventListener("visibilitychange",visibility);};
 },[]);
 function jump(index:number){
  const root=section.current,viewport=stage.current;if(!root||!viewport)return;
  const top=window.scrollY+root.getBoundingClientRect().top+(root.offsetHeight-viewport.offsetHeight)*index/(chapters.length-1);
  window.scrollTo({top,behavior:reduced.current?"instant":"smooth"});
 }
 return <section ref={section} className="cj-journey" id="experiencia" aria-label="Experiencia cinematográfica de Granada PD">
  <div ref={stage} className={`cj-stage cj-${mode}`} data-chapter={active}>
   <div className="cj-backdrop" aria-hidden="true"><div className="cj-horizon"/><div className="cj-street"/><div className="cj-fallback-car"><div/><i/><i/></div></div>
   <div className="cj-canvas" ref={canvasHost} aria-hidden="true"/>
   <div className="cj-grade" aria-hidden="true"/>
   <div className="cj-frame" aria-hidden="true"><i/><i/><i/><i/></div>
   <header className="cj-header"><span><i/> GRANADA PD <b>/</b> EXPERIENCIA INTERACTIVA</span><span className="cj-header-right">RECREACIÓN FICTICIA <b>·</b> {String(active+1).padStart(2,"0")}/06</span></header>
   <div className="cj-chapter-area">
    {chapters.map((c,i)=><div key={c.id} className={`cj-copy cj-copy--${c.side} ${active===i?"is-current":""}`} aria-hidden={active!==i} inert={active!==i}>
      <div className="cj-eyebrow"><span>{c.id}</span>{c.eyebrow}</div>
      <h2>{c.title.split("\n").map((line,j)=><span key={j}>{line}</span>)}</h2><p>{c.body}</p>
      {i===chapters.length-1?<Link href="/como-jugar" className="cj-action">Comienza tu historia <span>↗</span></Link>:<button className="cj-action" onClick={()=>jump(i+1)}>Continuar <span>↓</span></button>}
    </div>)}
   </div>
   <nav className="cj-chapters" aria-label="Capítulos de la experiencia">
    {chapters.map((c,i)=><button type="button" key={c.id} onClick={()=>jump(i)} aria-current={i===active?"step":undefined} className={i===active?"is-current":i<active?"is-past":""}><span>{c.id}</span><b>{c.label}</b></button>)}
   </nav>
   <footer className="cj-footer"><span className="cj-scroll"><i/> DESPLAZA PARA AVANZAR</span><div className="cj-progress" aria-hidden="true"><div ref={progressBar}/></div><div className="cj-controls">{motion&&<button type="button" aria-pressed={paused} onClick={()=>setPaused(v=>!v)}>{paused?"Reanudar ambiente":"Pausar ambiente"}</button>}<a href="#intro">Saltar experiencia ↗</a></div></footer>
  </div>
 </section>;
}
