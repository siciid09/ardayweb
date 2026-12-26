"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

export default function HomeMotion() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!("IntersectionObserver" in window) || !Element.prototype.animate) return;
    const playing = new Set<Animation>();
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (target.closest(".home:has(.motion-toggle[aria-pressed=true])") || preference.matches || target.matches(":focus-within")) continue;
        const stagger = target.matches(".cards a, .tools article, .match > *")
          ? Array.from(target.parentElement!.children).indexOf(target) * 75 : 0;
        const side = target.matches(".match div:first-child") ? -18 :
          target.matches(".match div:last-child") ? 18 : 0;
        const animation = target.animate([
          { opacity: 0, translate: side + "px 22px", scale: side ? .92 : .985 },
          { opacity: 1, translate: "0 0", scale: 1 },
        ], { duration: 580, delay: stagger, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" });
        playing.add(animation);
        animation.onfinish = () => playing.delete(animation);
      }
    }, { rootMargin: "0px 0px -4% 0px" });
    function stop() {
      playing.forEach(animation => animation.cancel());
      playing.clear();
    }
    preference.addEventListener("change", stop);
    document.querySelectorAll(".home main :is(.cards a, .tools article, .demo, .plan, .exam-sheet, .deck, .match > *, .faq > div, .closing .wrap)").forEach(el => observer.observe(el));
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", stop);
      stop();
    };
  }, []);
  return <button type="button" className="motion-toggle" aria-pressed={paused}
    aria-label="Pause automatic motion" title={paused ? "Resume motion" : "Pause motion"}
    onClick={() => setPaused(value => !value)}>
    {paused ? <Play size={16} fill="currentColor"/> : <Pause size={16} fill="currentColor"/>}
    <span>{paused ? "Resume" : "Pause"} motion</span>
  </button>;
}
