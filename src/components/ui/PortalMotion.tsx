"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const GROUPS = ".gp-grid,.ev-service-grid,.gp-index,.gp-faq,.gp-checklist";
const TARGETS = [
  ".gp-section-head > *", ".gp-grid > .gp-card", ".ev-service-grid > .ev-service",
  ".gp-index > a", ".gp-faq > details", ".gp-checklist > label",
  ".gp-article > h2", ".gp-article > p", ".gp-article > section",
  ".gp-article > ul", ".gp-next", ".ev-world-copy > *", ".ev-world-map",
  ".gp-notice", "[data-gp-reveal]"
].join(",");
const clamp = (n: number) => Math.min(1, Math.max(0, n));

export function PortalMotion() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.getElementById("main-content");
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const seen = new WeakSet<Element>();
    const pending = new Set<Element>();
    const running = new Map<Element, Animation>();
    const prepared = new Map<Element, Animation>();
    let scenes: HTMLElement[] = [];
    let frame = 0;
    let scanFrame = 0;
    let observer: IntersectionObserver | undefined;
    let resize: ResizeObserver | undefined;
    const ease = "cubic-bezier(.22,.75,.25,1)";

    function prepare(el: Element) {
      if (typeof el.animate !== "function" || el.contains(document.activeElement)) {
        seen.add(el); return;
      }
      const group = el.parentElement?.closest(GROUPS);
      const index = group && group === el.parentElement ? Array.from(group.children).indexOf(el) : 0;
      const delay = Math.min(Math.max(0,index) * 28, 84);
      const explicit = el.getAttribute("data-gp-reveal");
      const side = explicit === "left" || el.matches(".ev-world-copy > *") ? -1 :
        explicit === "right" || el.matches(".ev-world-map") ? 1 : 0;
      // Set the initial visual state while the element is still off screen.
      // No clipping or filter: only compositor-friendly opacity and translation.
      const animation = el.animate([
        {opacity: .18, translate: `${side * 22}px ${side ? 6 : 20}px`},
        {opacity: 1, translate: "0px 0px"}
      ], {duration: 740, delay, easing: ease, fill: "both"});
      animation.pause();
      animation.currentTime = 0;
      prepared.set(el, animation);
      pending.add(el);
      observer?.observe(el);
    }

    function play(el: Element) {
      if (seen.has(el) || !prepared.has(el)) return;
      seen.add(el);
      pending.delete(el);
      observer?.unobserve(el);
      const animation = prepared.get(el);
      prepared.delete(el);
      if (!animation) return;
      if (reduced.matches || el.contains(document.activeElement)) {
        animation.cancel(); return;
      }
      running.set(el, animation);
      animation.onfinish = () => {
        if (running.get(el) === animation) running.delete(el);
        // Return ownership to normal CSS, only after reaching the final frame.
        animation.cancel();
      };
      animation.oncancel = () => {
        if (running.get(el) === animation) running.delete(el);
      };
      animation.play();
    }

    function releasePrepared(el: Element) {
      observer?.unobserve(el);
      pending.delete(el);
      prepared.get(el)?.cancel();
      prepared.delete(el);
    }

    function scan() {
      scanFrame = 0;
      scenes = Array.from(root!.querySelectorAll<HTMLElement>("[data-gp-scroll-scene]"));
      for (const el of pending) {
        if (!root!.contains(el)) releasePrepared(el);
      }
      for (const [el, animation] of running) {
        if (!root!.contains(el)) {animation.cancel(); running.delete(el);}
      }
      if (!reduced.matches && observer) {
        root!.querySelectorAll(TARGETS).forEach(el => {
          if (seen.has(el) || pending.has(el) ||
              el.closest(".cj-journey,.ev-home,.ev-hero,.gp-card .gp-article") ||
              el.parentElement?.closest(TARGETS)) return;
          const box = el.getBoundingClientRect();
          // Never hide already-visible text, including navigation restored by the browser.
          if (box.top < window.innerHeight + 24) {seen.add(el); return;}
          prepare(el);
        });
      }
      request();
    }

    function update() {
      frame = 0;
      const height = window.innerHeight;
      const max = document.documentElement.scrollHeight - height;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? clamp(window.scrollY/max) : 0})`;
      if (reduced.matches) return;
      for (const el of pending) {
        const bounds = el.getBoundingClientRect();
        if (bounds.bottom <= 0) {seen.add(el); releasePrepared(el);}
        else if (bounds.top < height + 80) play(el);
      }
      // Read layout first, then write CSS variables; never re-render React on scroll.
      const values = scenes.map(scene => {
        const rect = scene.getBoundingClientRect();
        const steps = Array.from(scene.querySelectorAll<HTMLElement>("[data-gp-scroll-step]"));
        const line = height * .58;
        const boxes = steps.map(step => step.getBoundingClientRect());
        let active = Math.max(0, Math.min(boxes.length - 1, Number(scene.dataset.gpActive || 0)));
        const deadband = 22;
        while (active + 1 < boxes.length && boxes[active + 1].top <= line - deadband) active++;
        while (active > 0 && boxes[active].top > line + deadband) active--;
        const start = boxes[0]?.top ?? rect.top;
        const end = boxes[boxes.length-1]?.top ?? rect.bottom;
        return {scene,steps,active, visible:rect.bottom>0 && rect.top<height, progress:clamp((line-start)/Math.max(1,end-start))};
      });
      for (const {scene,steps,active,progress,visible} of values) {
        if (scene.dataset.gpVisible !== String(visible)) scene.dataset.gpVisible = String(visible);
        scene.style.setProperty("--gp-scroll-progress", String(progress));
        if (scene.dataset.gpActive !== String(active)) {
          scene.dataset.gpActive = String(active);
          steps.forEach((step,i) => {step.dataset.gpCurrent = String(i === active);});
        }
      }
    }
    function request() {if (!frame) frame = requestAnimationFrame(update);}
    function requestScan() {if (!scanFrame) scanFrame = requestAnimationFrame(scan);}
    function configure() {
      observer?.disconnect();
      prepared.forEach(a => a.cancel());
      prepared.clear();
      pending.clear();
      running.forEach(a => a.cancel());
      running.clear();
      if (!reduced.matches && "IntersectionObserver" in window) {
        observer = new IntersectionObserver(entries => {
          for (const entry of entries) if (entry.isIntersecting) play(entry.target);
        }, {rootMargin:"0px 0px 110px 0px",threshold:0});
      } else {
        observer = undefined;
        scenes.forEach(scene => {
          scene.style.removeProperty("--gp-scroll-progress");
          delete scene.dataset.gpActive;
          delete scene.dataset.gpVisible;
          scene.querySelectorAll<HTMLElement>("[data-gp-scroll-step]").forEach(step => delete step.dataset.gpCurrent);
        });
      }
      scan();
    }
    function focus(event: FocusEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      for (const [el,animation] of running) {
        if (el.contains(target)) animation.cancel();
      }
      for (const el of pending) {
        if (el.contains(target)) {seen.add(el); releasePrepared(el);}
      }
    }
    const mutations = new MutationObserver(requestScan);
    mutations.observe(root,{childList:true,subtree:true});
    if ("ResizeObserver" in window) {
      resize = new ResizeObserver(request);
      resize.observe(root);
    }
    configure();
    window.addEventListener("scroll",request,{passive:true});
    window.addEventListener("resize",requestScan,{passive:true});
    root.addEventListener("focusin",focus);
    reduced.addEventListener("change",configure);

    return () => {
      observer?.disconnect(); mutations.disconnect(); resize?.disconnect();
      prepared.forEach(a => a.cancel()); prepared.clear(); pending.clear();
      running.forEach(a => a.cancel());
      if (frame) cancelAnimationFrame(frame);
      if (scanFrame) cancelAnimationFrame(scanFrame);
      window.removeEventListener("scroll",request);
      window.removeEventListener("resize",requestScan);
      root.removeEventListener("focusin",focus);
      reduced.removeEventListener("change",configure);
      scenes.forEach(scene => {
        scene.style.removeProperty("--gp-scroll-progress");
        delete scene.dataset.gpActive;
          delete scene.dataset.gpVisible;
        scene.querySelectorAll<HTMLElement>("[data-gp-scroll-step]").forEach(step => delete step.dataset.gpCurrent);
      });
    };
  },[pathname]);

  return <div ref={bar} className="cj-site-progress" aria-hidden="true"/>;
}
