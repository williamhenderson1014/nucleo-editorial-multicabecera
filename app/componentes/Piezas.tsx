"use client";

import { useEffect, useRef, useState, ReactNode } from "react";
import { Anuncio } from "../contenido";

export function Iniciales({ nombre }: { nombre: string }) {
  const ini = nombre
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("");
  return <span className="avatar" aria-hidden="true">{ini}</span>;
}

export function Revelar({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visto, setVisto] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            setVisto(true);
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -60px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={visto ? "revelar visible" : "revelar"} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function Hueco({ anuncio, clase }: { anuncio: Anuncio; clase: string }) {
  return (
    <aside className={`hueco ${clase}`} aria-label="Espacio comercial">
      <div className="anuncio-regla" />
      <div className="anuncio-marca">{anuncio.marca}</div>
      <div className="anuncio-reclamo">{anuncio.reclamo}</div>
      <div className="anuncio-sector">{anuncio.sector}</div>
    </aside>
  );
}

export function IconoPlay() {
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" fill="none" aria-hidden="true">
      <circle cx="26" cy="26" r="25" stroke="#fff" strokeWidth="1.5" opacity="0.9" />
      <path d="M21 17.5 36 26 21 34.5V17.5Z" fill="#fff" />
    </svg>
  );
}

export function IconoCompartir({ tipo }: { tipo: "x" | "fb" | "in" | "wa" }) {
  const p: Record<string, string> = {
    x: "M13.8 10.6 21.1 2h-1.7l-6.3 7.4L8 2H2.2l7.7 11.2L2.2 22h1.7l6.7-7.8L15.9 22h5.8l-7.9-11.4Zm-2.4 2.8-.8-1.1L4.5 3.3h2.6l5 7.1.8 1.1 6.5 9.2h-2.6l-5.4-7.3Z",
    fb: "M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12Z",
    in: "M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C21.6 8.65 22 11.1 22 14.2V21h-4v-6c0-1.43-.03-3.27-2-3.27-2 0-2.3 1.56-2.3 3.17V21h-4V9Z",
    wa: "M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.2 1.2-1.7 1.2-.5.1-.9.2-3-.6a11 11 0 0 1-4.5-4c-.3-.5-1.2-1.7-1.2-3.2s.8-2.3 1.1-2.6c.3-.3.6-.4.8-.4h.6c.2 0 .5-.1.7.5l1 2.3c.1.2.1.4 0 .6l-.4.6-.3.3c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2 1.3 2.3 1.4.3.2.5.1.7-.1l.9-1c.2-.3.4-.2.6-.1l2.1 1c.3.1.5.2.5.3.1.2.1.6-.1 1.1Z",
  };
  const etiqueta = { x: "X", fb: "Facebook", in: "LinkedIn", wa: "WhatsApp" }[tipo];
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" role="img" aria-label={etiqueta}>
      <path d={p[tipo]} />
    </svg>
  );
}
