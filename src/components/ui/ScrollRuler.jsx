import { useEffect, useRef, useState } from "react";

export default function ScrollRuler() {
  const rail = useRef(null);
  const dragging = useRef(false);
  const [near, setNear] = useState(false);
  const [metrics, setMetrics] = useState({ top: 0, size: 0 });

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const root = document.documentElement;
        const range = Math.max(0, root.scrollHeight - window.innerHeight);
        const size = range ? Math.max(8, (window.innerHeight / root.scrollHeight) * 100) : 100;
        setMetrics({ top: range ? (window.scrollY / range) * (100 - size) : 0, size });
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const observer = new ResizeObserver(update);
    observer.observe(document.documentElement);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scrollToPointer = (event) => {
    const bounds = rail.current?.getBoundingClientRect();
    if (!bounds) return;
    const progress = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));
    const range = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: progress * range, behavior: "instant" });
  };

  return (
    <div
      className={`scroll-ruler${near ? " is-near" : ""}`}
      ref={rail}
      role="scrollbar"
      aria-label="Posição na página"
      aria-controls="conteudo"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(metrics.size < 100 ? (metrics.top / (100 - metrics.size)) * 100 : 0)}
      tabIndex={0}
      onPointerEnter={() => setNear(true)}
      onPointerLeave={() => { if (!dragging.current) setNear(false); }}
      onPointerDown={(event) => {
        dragging.current = true;
        event.currentTarget.setPointerCapture(event.pointerId);
        scrollToPointer(event);
      }}
      onPointerMove={(event) => dragging.current && scrollToPointer(event)}
      onPointerUp={() => { dragging.current = false; }}
      onPointerCancel={() => { dragging.current = false; setNear(false); }}
      onKeyDown={(event) => {
        const step = event.shiftKey ? window.innerHeight : 80;
        if (event.key === "ArrowDown" || event.key === "ArrowRight") window.scrollBy({ top: step });
        else if (event.key === "ArrowUp" || event.key === "ArrowLeft") window.scrollBy({ top: -step });
        else if (event.key === "PageDown") window.scrollBy({ top: window.innerHeight });
        else if (event.key === "PageUp") window.scrollBy({ top: -window.innerHeight });
        else if (event.key === "Home") window.scrollTo({ top: 0 });
        else if (event.key === "End") window.scrollTo({ top: document.documentElement.scrollHeight });
        else return;
        event.preventDefault();
      }}
    >
      <span className="scroll-ruler-thumb" style={{ top: `${metrics.top}%`, height: `${metrics.size}%` }} aria-hidden="true">
        <i />
      </span>
      <span className="scroll-ruler-label scroll-ruler-label-top" aria-hidden="true">GOENGINE <b>00</b></span>
      <span className="scroll-ruler-label scroll-ruler-label-bottom" aria-hidden="true">FIM <b>100</b></span>
      <span className="scroll-ruler-scale" aria-hidden="true">
        {Array.from({ length: 11 }, (_, index) => (
          <span className="scroll-ruler-tick" key={index}>
            <i />
            <b>{String(index * 10).padStart(2, "0")}</b>
          </span>
        ))}
      </span>
    </div>
  );
}
