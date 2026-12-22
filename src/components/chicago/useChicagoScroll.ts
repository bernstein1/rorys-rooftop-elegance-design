import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Opens Chicago pages at the top, or at the section named in the link, clear of the fixed top menu. */
export function useChicagoScroll() {
  const { hash, key } = useLocation();
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return; }
    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!target) return;
    const go = () => target.scrollIntoView();
    go();
    // The inquiry form loads late and pushes later sections down, so hold the target until the visitor moves.
    const observer = window.ResizeObserver ? new ResizeObserver(go) : undefined;
    observer?.observe(document.body);
    const stop = () => observer?.disconnect();
    const timer = window.setTimeout(stop, 4000);
    const events = ["wheel", "touchstart", "keydown", "mousedown"];
    events.forEach(name => window.addEventListener(name, stop, { once: true, passive: true }));
    return () => { stop(); window.clearTimeout(timer); events.forEach(name => window.removeEventListener(name, stop)); };
  }, [hash, key]);
}
