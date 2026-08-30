"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCabecera } from "../../contexto";
import { ARTICULOS, ANUNCIOS } from "../../contenido";
import { BarraUltima, Selector, Cabezal, Pie } from "../../componentes/Marco";
import { Hueco, Iniciales, IconoCompartir, Revelar } from "../../componentes/Piezas";

export default function Pagina() {
  const { cabecera } = useCabecera();
  const params = useParams<{ slug: string }>();
  const arts = ARTICULOS[cabecera.id];
  const anuncios = ANUNCIOS[cabecera.id];

  const art = arts.find((a) => a.slug === params?.slug) ?? arts[0];
  const otras = arts.filter((a) => a.slug !== art.slug).slice(0, 3);
  const mitad = Math.ceil(art.cuerpo.length / 2);

  return (
    <>
      <BarraUltima />
      <Selector />
      <Cabezal />

      <main className="limite">
        <div className="articulo">
          <article className="cuerpo-articulo">
            <div className="kicker">{art.seccion}</div>
            <h1 className="titular">{art.titular}</h1>
            <p className="subtitulo">{art.entradilla}</p>

            <div className="barra-firma">
              <Iniciales nombre={art.autor} />
              <div>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{art.autor}</div>
                <div className="meta">{art.fecha} · {art.minutos} min de lectura</div>
              </div>
              <div className="compartir">
                {(["x", "fb", "in", "wa"] as const).map((t) => (
                  <button key={t} aria-label={`Compartir en ${t}`}>
                    <IconoCompartir tipo={t} />
                  </button>
                ))}
              </div>
            </div>

            <img className="foto-articulo" src={art.imagen} alt="" width={1600} height={900} fetchPriority="high" />
            <div className="pie-foto">
              {art.seccion} · Imagen de archivo de la redacción de {cabecera.territorio}
            </div>

            <div className="texto" style={{ marginTop: 26 }}>
              {art.cuerpo.slice(0, mitad).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <Hueco anuncio={anuncios[2]} clase="hueco-articulo" />

            <div className="texto">
              {art.cuerpo.slice(mitad).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="ficha-autor">
              <Iniciales nombre={art.autor} />
              <div>
                <h4>{art.autor}</h4>
                <p>
                  {art.cargo} de {cabecera.nombre}. Cubre {art.seccion.toLowerCase()} en {cabecera.territorio}
                  {" "}y firma la información de seguimiento de esta sección.
                </p>
              </div>
            </div>

            <section className="relacionadas">
              <div className="bloque-titulo" style={{ border: 0, marginBottom: 6 }}>
                <h4>Seguir leyendo</h4>
              </div>
              <div className="rejilla">
                {otras.map((a, i) => (
                  <Revelar key={a.slug} delay={i * 80}>
                    <Link href={`/articulo/${a.slug}`} className="pieza" style={{ display: "block" }}>
                      <img src={a.imagen} alt="" width={1000} height={666} loading="lazy" />
                      <h3 className="titular">{a.titular}</h3>
                      <p>{a.entradilla}</p>
                    </Link>
                  </Revelar>
                ))}
              </div>
            </section>
          </article>

          <aside className="lateral">
            <div>
              <div className="bloque-titulo"><h4>Lo más leído</h4></div>
              <ul className="crono">
                {arts.map((a, i) => (
                  <li key={a.slug}>
                    <span className="hora">{String(i + 1).padStart(2, "0")}</span>
                    <Link href={`/articulo/${a.slug}`}><p>{a.titular}</p></Link>
                  </li>
                ))}
              </ul>
            </div>
            <Hueco anuncio={anuncios[1]} clase="hueco-lateral" />
          </aside>
        </div>
      </main>

      <Pie />
    </>
  );
}
