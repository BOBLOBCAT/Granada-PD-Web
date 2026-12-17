"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { CinematicJourney } from "./CinematicJourney";
import { DispatchDemo } from "@/components/ui/DispatchDemo";
import { ActionLink } from "@/components/ui/Editorial";

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const coordsRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
    const tl = gsap.timeline();

    tl.fromTo(
      lineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 0.8, ease: "expo.out" }
    )
      .fromTo(
        titleRef.current,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "expo.out",
        },
        "-=0.4"
      )
      .fromTo(
        subtitleRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "expo.out" },
        "-=0.4"
      )
      .fromTo(
        coordsRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.4 },
        "-=0.2"
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <>
    <section ref={containerRef} className="ev-home" aria-label="Presentación principal">
      <div className="ev-siren ev-siren--blue" aria-hidden="true"/>
      <div className="ev-siren ev-siren--red" aria-hidden="true"/>
      <div ref={lineRef} className="ev-home-topline"/>
      <div className="gp-wrap ev-home-wrap">
        <div className="ev-home-top"><span><i/> Una experiencia de roleplay en Roblox</span><span ref={coordsRef}>Granada, España · 37.1763° N / 3.5986° W</span></div>
        <div className="ev-home-grid">
          <div className="ev-home-copy">
            <p className="gp-kicker">Una ciudad. Tres servicios.</p>
            <h1 ref={titleRef}>Granada<span>PD<span className="ev-home-dot">.</span></span></h1><p className="art-home-line">Cada historia empieza en la calle.</p>
            <p ref={subtitleRef} className="ev-home-lead">Ponte al otro lado de una llamada. Policía, sanitarios y bomberos comparten una ciudad en la que cada decisión cuenta. Vive el roleplay de emergencias en Roblox.</p>
            <div className="gp-actions"><ActionLink label="Descubre el juego" href="/juego"/><ActionLink label="Cómo jugar" href="/como-jugar" secondary/></div>
            <div className="ev-home-services"><span><i/> Policía</span><span><i/> Sanitarios</span><span><i/> Bomberos</span></div>
          </div>
          <div className="art-dispatch-wrap"><div className="art-dispatch-caption"><span>Perspectiva operativa</span><span>Demostración interactiva</span></div><DispatchDemo/></div>
        </div>
        <div className="ev-home-bottom"><a className="cj-enter" href="#experiencia">↓ Explorar Granada PD</a><span>Experiencia ficticia · No es un servicio real de emergencias</span></div>
      </div>
    </section>
    <CinematicJourney/>
    </>
  );
}
