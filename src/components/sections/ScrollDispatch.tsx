import { ActionLink } from "@/components/ui/Editorial";

const steps = [
  {number:"01", channel:"OBSERVACIÓN", title:"Todo empieza con una escena.", text:"Una calle cualquiera. Una conversación. Una situación inesperada. En el roleplay, cada jugador aporta algo a la historia antes de que intervenga ningún servicio.", code:"CONTEXTO", color:"blue", href:"/guias/inicio", label:"Fundamentos del roleplay"},
  {number:"02", channel:"COORDINACIÓN", title:"Distintos roles. Una misma historia.", text:"Policía, sanitarios y bomberos comparten el escenario. La comunicación y el respeto por el papel de los demás permiten construir una intervención coherente.", code:"COMUNICACIÓN", color:"amber", href:"/guias/radio", label:"Guía de comunicación"},
  {number:"03", channel:"RESOLUCIÓN", title:"La historia continúa contigo.", text:"Una escena no acaba simplemente cuando termina la emergencia. Las decisiones, las consecuencias y las nuevas interacciones dan vida a Granada PD.", code:"CONTINUIDAD", color:"red", href:"/como-jugar", label:"Empieza tu historia"},
] as const;

export function ScrollDispatch() {
  return (
    <section className="sd-section" id="coordinacion" aria-labelledby="sd-title">
      <div className="gp-wrap">
        <header className="sd-heading">
          <div data-gp-reveal="left"><p className="gp-kicker">La ciudad en movimiento</p>
            <h2 id="sd-title">Una ciudad.<br/><em>Una frecuencia.</em></h2></div>
          <p data-gp-reveal="right">Desplázate a través de una escena ficticia de roleplay y descubre cómo las distintas perspectivas se conectan.</p>
        </header>
        <div className="sd-layout" data-gp-scroll-scene>
          <div className="sd-sticky" aria-hidden="true">
            <div className="sd-monitor">
              <div className="sd-monitor-head"><span><i/> Granada · Canal conceptual</span><span>GP · 03</span></div>
              <svg className="sd-map" viewBox="0 0 640 420" fill="none">
                <defs>
                  <linearGradient id="sd-route-color"><stop stopColor="#92c2d9"/><stop offset=".5" stopColor="#e0c58c"/><stop offset="1" stopColor="#db9c91"/></linearGradient>
                </defs>
                <image href="/granada-art/city-plan.webp" x="0" y="0" width="640" height="420" preserveAspectRatio="none"/>
                <rect width="640" height="420" fill="#121d21" opacity=".14"/>
                <path d="M70 226H175L295 115H465V250L550 264" stroke="#dbe7f0" strokeOpacity=".2" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
                <path className="sd-route-progress" d="M70 226H175L295 115H465V250L550 264" pathLength="1" stroke="url(#sd-route-color)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
                {[[70,226,"#92c2d9"],[295,115,"#e0c58c"],[550,264,"#db9c91"]].map(([x,y,color],i)=>
                  <g className={`sd-node sd-node--${i}`} key={i} transform={`translate(${x} ${y})`} style={{color:String(color)}}>
                    <circle className="sd-node-ring" r="28" stroke="currentColor" strokeWidth="1.5"/><circle r="13" fill="#111820" stroke="currentColor" strokeWidth="2"/><circle r="5" fill="currentColor"/><text x="0" y="-37" textAnchor="middle" fill="currentColor" fontSize="13" fontFamily="monospace">0{i+1}</text>
                  </g>)}
                <g fill="#a2afbb" fontSize="11" fontFamily="monospace" letterSpacing="2"><text x="19" y="21">SECTOR / A</text><text x="454" y="402">PLANO FICTICIO</text></g>
              </svg>
              <div className="sd-monitor-body">
                <div className="sd-signal"><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/></div>
                <div className="sd-monitor-label">
                  {steps.map((step,i)=><div className={`sd-status sd-status--${i}`} key={step.number}><small>FASE / {step.number}</small><strong>{step.channel}</strong></div>)}
                </div>
              </div>
              <div className="sd-monitor-footer"><span>Secuencia narrativa</span><div className="sd-meter"><i/></div><span>03</span></div>
            </div>
          </div>
          <div className="sd-steps">
            {steps.map(step=><article key={step.number} className={`sd-step sd-step--${step.color}`} data-gp-scroll-step>
              <div data-gp-reveal="right" className="sd-step-content">
                <div className="sd-step-top"><span className="sd-number">{step.number}</span><span>{step.channel}<small>{step.code} / ROLEPLAY</small></span></div>
                <h3>{step.title}</h3><p>{step.text}</p>
                <ActionLink label={step.label} href={step.href} secondary/>
              </div>
            </article>)}
          </div>
        </div>
        <div className="sd-end" data-gp-reveal="up"><span>Fin de la secuencia · Granada PD</span><span>Escenario ilustrativo · no representa datos reales del juego.</span></div>
      </div>
    </section>
  );
}
