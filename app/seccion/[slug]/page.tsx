"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCabecera } from "../../contexto";
import { ARTICULOS, ANUNCIOS } from "../../contenido";
import { slugSeccion } from "../../util";
import { BarraUltima, Selector, Cabezal, Pie } from "../../componentes/Marco";
import { Hueco, Iniciales, Revelar } from "../../componentes/Piezas";

export default function Pagina() {
  const { cabecera } = useCabecera();
  const params = useParams<{ slug: string }>();
  const arts = ARTICULOS[cabecera.id];
  const anuncios = ANUNCIOS[cabecera.id];

  const nombre =
    cabecera.secciones.find((s) => slugSeccion(s) === params?.slug) ?? cabecera.secciones[0];
  const propias = arts.filter((a) => slugSeccion(a.seccion) === slugSeccion(nombre));
  const lista = propias.length ? propias : arts;
  const principal = lista[0];
  const resto = arts.filter((a) => a.slug !== principal.slug);

  return (
    <>
      <BarraUltima />
      <Selector />
      <Cabezal />

      <main className="limite">
        <div style={{ padding: "26px 0 6px" }}>
          <div className="kicker">Sección</div>
          <h1 className="titular" style={{ fontSize: "clamp(32px,6vw,58px)", marginTop: 8 }}>{nombre}</h1>
          <p style={{ opacity: 0.66, maxWidth: "58ch", marginTop: 10, lineHeight: 1.6 }}>
            Toda la información de {nombre.toLowerCase()} de {cabecera.nombre}, con la agenda propia de{" "}
            {cabecera.territorio}.
          </p>
        </div>
        <hr className="regla-gruesa" style={{ marginTop: 18 }} />

        <div className="destacado" style={{ borderTop: 0, marginTop: 0 }}>
          <div className="destacado-fila">
            <img src={principal.imagen} alt="" width={1400} height={1050} fetchPriority="high" />
            <div>
              <div className="kicker">{principal.seccion}</div>
              <h2 className="titular" style={{ marginTop: 10 }}>{principal.titular}</h2>
              <p style={{ opacity: 0.75, lineHeight: 1.6 }}>{principal.entradilla}</p>
              <div className="firma">
                <Iniciales nombre={principal.autor} />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{principal.autor}</div>
                  <div className="meta">{principal.fecha}</div>
                </div>
              </div>
              <Link href={`/articulo/${principal.slug}`} className="kicker" style={{ display: "inline-block", marginTop: 16 }}>
                Leer el reportaje
              </Link>
            </div>
          </div>
        </div>

        <Hueco anuncio={anuncios[0]} clase="hueco-billboard" />

        <section className="seccion" style={{ paddingTop: 0 }}>
          <div className="bloque-titulo"><h4>Últimas publicaciones</h4><span className="meta">{resto.length} piezas</span></div>
          <div className="rejilla">
            {resto.map((a, i) => (
              <Revelar key={a.slug} delay={i * 80}>
                <Link href={`/articulo/${a.slug}`} className="pieza" style={{ display: "block" }}>
                  <img src={a.imagen} alt="" width={1000} height={666} loading="lazy" />
                  <div className="kicker" style={{ marginBottom: 6 }}>{a.seccion}</div>
                  <h3 className="titular">{a.titular}</h3>
                  <p>{a.entradilla}</p>
                </Link>
              </Revelar>
            ))}
          </div>
        </section>

        <Hueco anuncio={anuncios[3]} clase="hueco-movil" />
      </main>

      <Pie />
    </>
  );
}
