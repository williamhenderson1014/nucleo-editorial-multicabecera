"use client";

import Link from "next/link";
import { useState, FormEvent } from "react";
import { useCabecera } from "./contexto";
import { ARTICULOS, VIDEOS, ANUNCIOS, BREVES, Video } from "./contenido";
import { slugSeccion } from "./util";
import { BarraUltima, Selector, Cabezal, Pie } from "./componentes/Marco";
import { Hueco, Iniciales, Revelar, IconoPlay } from "./componentes/Piezas";

export default function Portada() {
  const { cabecera } = useCabecera();
  const arts = ARTICULOS[cabecera.id];
  const videos = VIDEOS[cabecera.id];
  const anuncios = ANUNCIOS[cabecera.id];
  const breves = BREVES[cabecera.id];

  const [abierto, setAbierto] = useState<Video | null>(null);
  const [correo, setCorreo] = useState("");
  const [suscrito, setSuscrito] = useState(false);

  const apertura = arts[0];
  const secundarias = arts.slice(1, 5);
  const destacado = arts[2];

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    if (!correo.includes("@")) return;
    setSuscrito(true);
    setCorreo("");
  };

  return (
    <>
      <BarraUltima />
      <Selector />
      <Cabezal />

      <main className="limite">
        <div className="portada">
          <div>
            <Link href={`/articulo/${apertura.slug}`} style={{ display: "block" }}>
              <article className="apertura">
                <div className="foto">
                  <img src={apertura.imagen} alt="" width={1600} height={900} fetchPriority="high" />
                </div>
                <div>
                  <div className="kicker">{apertura.seccion}</div>
                  <h2 className="titular" style={{ marginTop: 10 }}>{apertura.titular}</h2>
                  <p className="entradilla" style={{ marginTop: 12 }}>{apertura.entradilla}</p>
                  <div className="firma">
                    <Iniciales nombre={apertura.autor} />
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{apertura.autor}</div>
                      <div className="meta">{apertura.fecha} · {apertura.minutos} min de lectura</div>
                    </div>
                  </div>
                </div>
              </article>
            </Link>

            <div className="secundarias" style={{ marginTop: 30 }}>
              {secundarias.map((a) => (
                <Link key={a.slug} href={`/articulo/${a.slug}`} className="secundaria">
                  <div>
                    <div className="kicker" style={{ marginBottom: 7 }}>{a.seccion}</div>
                    <h3 className="titular">{a.titular}</h3>
                    <div className="meta">{a.fecha} · {a.minutos} min</div>
                  </div>
                  <img src={a.imagen} alt="" width={92} height={66} loading="lazy" />
                </Link>
              ))}
            </div>
          </div>

          <aside className="lateral">
            <div>
              <div className="bloque-titulo"><h4>Al minuto</h4><span className="meta">Hoy</span></div>
              <ul className="crono">
                {breves.map((b, i) =>
                  b.slug ? (
                    <li key={i}>
                      <span className="hora">{b.hora}</span>
                      <Link href={`/articulo/${b.slug}`}><p>{b.texto}</p></Link>
                    </li>
                  ) : (
                    <li key={i}><span className="hora">{b.hora}</span><p>{b.texto}</p></li>
                  )
                )}
              </ul>
            </div>
            <Hueco anuncio={anuncios[1]} clase="hueco-lateral" />
          </aside>
        </div>

        <Hueco anuncio={anuncios[0]} clase="hueco-billboard" />

        {cabecera.secciones.slice(0, 5).map((sec, idx) => {
          const trio = [arts[idx % arts.length], arts[(idx + 1) % arts.length], arts[(idx + 2) % arts.length]];
          if (idx > 2) return null;
          return (
            <section className="seccion" key={sec}>
              <div className="bloque-titulo">
                <h4>{sec}</h4>
                <Link href={`/seccion/${slugSeccion(sec)}`} className="meta">Ver toda la sección</Link>
              </div>
              <div className="rejilla">
                {trio.map((a, i) => (
                  <Revelar key={`${sec}-${a.slug}`} delay={i * 90}>
                    <Link href={`/articulo/${a.slug}`} className="pieza" style={{ display: "block" }}>
                      <img src={a.imagen} alt="" width={1000} height={666} loading="lazy" />
                      <h3 className="titular">{a.titular}</h3>
                      <p>{a.entradilla}</p>
                    </Link>
                  </Revelar>
                ))}
              </div>
            </section>
          );
        })}

        <Hueco anuncio={anuncios[3]} clase="hueco-movil" />

        <section className="destacado">
          <div className="kicker">La historia del día</div>
          <div className="destacado-fila" style={{ marginTop: 16 }}>
            <img src={destacado.imagen} alt="" width={1400} height={1050} loading="lazy" />
            <div>
              <h2 className="titular">{destacado.titular}</h2>
              <p style={{ opacity: 0.75, lineHeight: 1.6 }}>{destacado.entradilla}</p>
              <div className="firma">
                <Iniciales nombre={destacado.autor} />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{destacado.autor}</div>
                  <div className="meta">{destacado.cargo}</div>
                </div>
              </div>
              <Link href={`/articulo/${destacado.slug}`} className="kicker" style={{ display: "inline-block", marginTop: 18 }}>
                Seguir leyendo
              </Link>
            </div>
          </div>
        </section>

        <section className="seccion">
          <div className="bloque-titulo"><h4>Vídeo</h4><span className="meta">{videos.length} piezas</span></div>
          <div className="videos">
            {videos.map((v, i) => (
              <Revelar key={v.id} delay={i * 80}>
                <button className="video" onClick={() => setAbierto(v)}>
                  <div className="marco">
                    <img src={v.imagen} alt="" width={900} height={506} loading="lazy" />
                    <span className="play"><IconoPlay /></span>
                    <span className="duracion">{v.duracion}</span>
                  </div>
                  <h3 className="titular">{v.titulo}</h3>
                  <p>{v.pie}</p>
                </button>
              </Revelar>
            ))}
          </div>
        </section>

        <section className="boletin">
          <div>
            <h3>Lo que pasa en {cabecera.territorio}, cada mañana a las siete</h3>
            <p>Un resumen corto, escrito por la redacción, con lo que de verdad cambia el día. Sin publicidad dentro.</p>
          </div>
          <div>
            <form className="form-boletin" onSubmit={enviar}>
              <input
                type="email"
                required
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                placeholder="Tu correo electrónico"
                aria-label="Correo electrónico"
              />
              <button type="submit">Suscribirme</button>
            </form>
            {suscrito && <div className="aviso-boletin">Listo. Te llegará mañana a las siete.</div>}
          </div>
        </section>
      </main>

      {abierto && (
        <div className="velo" role="dialog" aria-modal="true" onClick={() => setAbierto(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} style={{ position: "relative" }}>
            <button className="cerrar" onClick={() => setAbierto(null)} aria-label="Cerrar">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M1 1l14 14M15 1L1 15" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
            <img src={abierto.imagen} alt="" width={900} height={506} />
            <div className="modal-cuerpo">
              <div className="kicker">Vídeo · {abierto.duracion}</div>
              <h3 style={{ marginTop: 8 }}>{abierto.titulo}</h3>
              <p>{abierto.pie}</p>
              <p style={{ marginTop: 12, fontSize: 13, opacity: 0.55 }}>
                La reproducción no está conectada en esta versión de la página.
              </p>
            </div>
          </div>
        </div>
      )}

      <Pie />
    </>
  );
}
