import type { ReactNode, CSSProperties } from "react";

export type Scene = "city" | "briefing" | "library" | "protocol" | "community" | "bulletin" | "support" | "recruit" | "status" | "patches" | "identity" | "document" | "article" | "guide";
export function sceneFor(code: string): Scene {
  const scenes: Record<string, Scene> = {"El juego":"city","Cómo jugar":"briefing","Guías":"library","Guias":"guide","Normativa":"protocol","Comunidad":"community","Noticias":"bulletin","Soporte":"support","Solicitudes":"recruit","Estado del servicio":"status","Parches":"patches","Cuenta":"identity"};
  return scenes[code] ?? "document";
}
const sceneMeta: Record<Scene,[string,string]> = {
 city:["MAPA CONCEPTUAL","Ciudad / sectores"],briefing:["BRIEFING","Preparación / acceso"],library:["ARCHIVO DE CONSULTA","Biblioteca / recursos"],protocol:["PROTOCOLO","Convivencia / rol"],community:["RED DE COMUNICACIÓN","Comunidad / colaboración"],bulletin:["SALA DE PRENSA","Comunicados / portal"],support:["CENTRAL DE AYUDA","Incidencias / orientación"],recruit:["INCORPORACIÓN","Colaboración / solicitudes"],status:["PANEL DE SERVICIOS","Fuentes / consulta"],patches:["REGISTRO EDITORIAL","Versiones / cambios"],identity:["CONTROL DE ACCESO","Roblox / seguridad"],document:["DOCUMENTACIÓN","Portal / información"],article:["BOLETÍN","Lectura / portal"],guide:["MANUAL DE CAMPO","Lectura / orientación"]
};
export function SceneHeader({scene}: {scene:Scene}) {
 return <div className="ev-header"><span><i/> {sceneMeta[scene][0]}</span><span>GP / {sceneMeta[scene][1]}</span></div>;
}
export function CityMap({variant="city", activeStep, serviceColor="#f8d72d"}:{variant?:"city"|"radar";activeStep?:number;serviceColor?:string}) {
 const positions = [[70,221],[295,112],[550,258]] as const;
 const marker = activeStep === undefined ? undefined : positions[Math.max(0, Math.min(2,activeStep))];
 return <svg className="ev-map" viewBox="0 0 640 410" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
 <image href="/granada-art/city-plan.webp" x="0" y="0" width="640" height="410" preserveAspectRatio="xMidYMid slice"/>
 <rect width="640" height="410" fill="#121d21" opacity=".14"/>
 <g stroke="#c0c6b6" strokeWidth=".7" opacity=".45"><path d="M0 221H175L295 112H465V244L550 258"/><path d="M291 0V112L295 220V410"/></g>
 <path className="ev-route" d="M70 221H175L295 112H465V244L550 258" stroke={serviceColor} strokeWidth="3.2" strokeDasharray="11 7" strokeLinecap="round"/>
 {[[175,221,"#74b9ff"],[295,112,"#f8d72d"],[465,244,"#ff7b78"]].map(([x,y,c],i)=><g key={i}><circle className="ev-map-pulse" cx={x} cy={y} r="23" stroke={String(c)} strokeWidth="2" style={{animationDelay:`${i*.7}s`}}/><circle cx={x} cy={y} r="6" fill={String(c)}/><circle cx={x} cy={y} r="11" stroke={String(c)} strokeOpacity=".7"/></g>)}
 <g fill="#c6d3db" fontSize="10" fontFamily="sans-serif" letterSpacing="1.2" paintOrder="stroke" stroke="#1b2323" strokeWidth="3"><text x="54" y="28">SECTOR A</text><text x="482" y="159">SECTOR B</text><text x="38" y="386">SECTOR C</text><text x="498" y="392">N ↑</text></g>
 {marker && <g className="ev-unit" style={{transform:`translate(${marker[0]}px, ${marker[1]}px)`}}><circle r="18" stroke={serviceColor} strokeWidth="1.5" fill="#11171c"/><rect x="-7" y="-7" width="14" height="14" rx="3" fill={serviceColor}/><path d="M-4 0H4M0 -4V4" stroke="#11171c" strokeWidth="2"/></g>}
 {variant==="radar" && <g className="ev-map-sweep" style={{transformOrigin:"320px 205px"}}><path d="M320 205L320 12A193 193 0 0 1 487 108Z" fill="#e1c66c" opacity=".075"/><path d="M320 205V12" stroke="#e1c66c" strokeOpacity=".6" strokeWidth="1.2"/></g>}
 </svg>;
}
export function RadioWave(){return <svg className="ev-wave" viewBox="0 0 440 100" fill="none" aria-hidden="true"><path d="M0 50H440" stroke="#ffffff22" strokeDasharray="3 7"/>{Array.from({length:45},(_,i)=>{const h=10+((i*37)%77);return <rect key={i} className="ev-wave-bar" x={i*9.7} y={(100-h)/2} width="4" height={h} rx="2" fill="currentColor" style={{animationDelay:`${i*.045}s`}}/>;})}</svg>;}
function Rows({items}:{items:[string,string,string][]}){return <div className="ev-rows">{items.map(([n,t,d])=><div key={n}><span>{n}</span><div><strong>{t}</strong><small>{d}</small></div><i/></div>)}</div>;}
function Stack({items}:{items:[string,string][]}){return <div className="ev-stack">{items.map(([n,t],i)=><div key={n} style={{"--ev-i":i} as CSSProperties}><span>{n}</span><strong>{t}</strong><b>↗</b></div>)}</div>;}
export function SceneArt({scene}:{scene:Scene}) {
 let visual:ReactNode;
 switch(scene){
 case "city": visual=<><CityMap/><div className="ev-map-key"><span>● Policía</span><span>● Sanitarios</span><span>● Bomberos</span></div><p className="ev-note">Plano ilustrativo · no representa el mapa real del juego.</p></>;break;
 case "briefing":visual=<><div className="ev-big-number">01<span>/ 03</span></div><Rows items={[["01","Accede a Roblox","Localiza la experiencia"],["02","Prepárate","Consulta las reglas y guías"],["03","Participa","Construye tu primera escena"]]}/></>;break;
 case "library":visual=<><div className="ev-file-tabs"><span>ARCHIVO</span><span>ÍNDICE</span><span>CONSULTA</span></div><Stack items={[["GP / 01","Primeros pasos"],["GP / 02","Comunicaciones"],["GP / 03","Vehículos y servicios"]]}/><div className="ev-barcode"/></>;break;
 case "protocol":visual=<><div className="ev-protocol-mark">§<span>PRINCIPIOS<br/>DE ROLEPLAY</span></div><Rows items={[["01","Respeto","Cuida la experiencia de los demás"],["02","Coherencia","Interpreta tu personaje"],["03","Responsabilidad","Consulta las normas oficiales"]]}/></>;break;
 case "community":visual=<><div className="ev-network"><svg viewBox="0 0 400 240" aria-hidden="true"><g stroke="currentColor" fill="none" strokeDasharray="5 7"><path d="M200 120L70 45M200 120L330 45M200 120L70 195M200 120L330 195"/></g></svg><b>GP</b><span>JUGADORES</span><span>STAFF</span><span>DESARROLLO</span><span>COMUNIDAD</span></div><RadioWave/><p className="ev-note">Red conceptual · sin datos de actividad en directo.</p></>;break;
 case "bulletin":visual=<><div className="ev-news-label">GRANADA PD <span>EDITORIAL</span></div><div className="ev-news-type">EL<br/>BOLETÍN<span>.</span></div><div className="ev-news-lines"><i/><i/><i/></div><p className="ev-note">Información del portal · sin titulares de última hora ficticios.</p></>;break;
 case "support":visual=<><div className="ev-terminal-title"><span>GP://AYUDA</span><span>_</span></div><Rows items={[["01","Identifica","Acceso, juego o comunidad"],["02","Documenta","Describe lo sucedido"],["03","Prepara","Copia o descarga tu reporte"]]}/><div className="ev-terminal-end">› Reporte local / sin envío automático <i/></div></>;break;
 case "recruit":visual=<><div className="ev-id-card"><div className="ev-id-symbol">GP</div><div><small>FICHA DE COLABORACIÓN</small><strong>Tu próxima misión</strong><span>Granada PD / proyecto</span></div></div><Stack items={[["01","Administración"],["02","Desarrollo"],["03","Entrega de trabajo"]]}/></>;break;
 case "status":visual=<><div className="ev-status-title">Fuentes de consulta <span>NO LIVE</span></div><RadioWave/><Rows items={[["WEB","Portal","Información disponible aquí"],["RBX","Roblox","Consultar página oficial"],["GP","Juego y comunidad","Fuentes según configuración"]]}/></>;break;
 case "patches":visual=<><div className="ev-version">CHANGE<span>LOG</span></div><div className="ev-time"><div><i/><b>Portal</b><small>Mejoras de navegación y contenido</small></div><div><i/><b>Experiencia</b><small>Versiones confirmadas por el equipo</small></div><div><i/><b>Próximos cambios</b><small>Consultar comunicados oficiales</small></div></div></>;break;
 case "identity":visual=<><div className="ev-shield"><svg viewBox="0 0 120 140" aria-hidden="true"><path d="M60 4L112 24V69Q112 110 60 136Q8 110 8 69V24Z" fill="none" stroke="currentColor" strokeWidth="2"/><rect x="40" y="57" width="40" height="33" rx="4" stroke="currentColor" fill="none" strokeWidth="3"/><path d="M48 57V46a12 12 0 0 1 24 0v11" stroke="currentColor" fill="none" strokeWidth="3"/></svg></div><Rows items={[["01","Cuenta de Roblox","Accede desde la plataforma oficial"],["02","Seguridad","No compartas credenciales"]]}/></>;break;
 case "article": case "guide":visual=<><div className="ev-reading-mark">{scene==="guide"?"MANUAL":"LECTURA"}<span>GP / DOCUMENTACIÓN</span></div><div className="ev-news-lines"><i/><i/><i/></div></>;break;
 default:visual=<><div className="ev-reading-mark">GP<span>DOCUMENTO INFORMATIVO</span></div><div className="ev-news-lines"><i/><i/><i/></div></>;
 }
 return <div className={`ev-art ev-art--${scene}`} aria-hidden="true"><SceneHeader scene={scene}/><div className="ev-art-body">{visual}</div><div className="ev-footer"><span>GRANADA PD / ROBLOX</span><span>DISEÑO CONCEPTUAL</span></div></div>;
}
