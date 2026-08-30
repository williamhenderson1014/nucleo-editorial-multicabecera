"use client";

import Link from "next/link";
import { useCabecera } from "../contexto";
import { BREVES } from "../contenido";
import { IdCabecera } from "../cabeceras";
import { slugSeccion } from "../util";

const PUNTO: Record<IdCabecera, string> = {
  norte: "#1f5f8b",
  costa: "#0e8f86",
  centro: "#a8712a",
  levante: "#cc4a1b",
  capital: "#c8102e",
  horizonte: "#5a7d2a",
};

const FECHA = "Lunes, 14 de septiembre de 2026";

export function Selector() {
  const { cabecera, cambiar, todas } = useCabecera();
  return (
    <div className="selector">
      <div className="limite selector-fila">
        <span className="selector-titulo">Cabeceras del grupo</span>
        <div className="chips" role="group" aria-label="Elegir cabecera">
          {todas.map((c) => (
            <button
              key={c.id}
              className="chip"
              aria-pressed={c.id === cabecera.id}
              onClick={() => cambiar(c.id)}
            >
              <span className="marca-punto" style={{ background: PUNTO[c.id] }} />
              {c.nombre}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BarraUltima() {
  const { cabecera } = useCabecera();
  const breves = BREVES[cabecera.id];
  const cinta = [...breves, ...breves];
  return (
    <div className="barra-ultima">
      <div className="limite cinta-caja">
        <span className="etiqueta">
          <span className="punto" />
          Última hora
        </span>
        <div className="cinta">
          {cinta.map((b, i) => (
            <span key={i}>
              {b.hora}  ·  {b.texto}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Cabezal() {
  const { cabecera } = useCabecera();
  return (
    <header>
      <div className="limite cabecera">
        <Link href="/">
          <h1 className="masthead">{cabecera.nombre}</h1>
        </Link>
        <div className="lema">{cabecera.lema}</div>
        <div className="fecha-linea">
          {FECHA}  ·  {cabecera.territorio}  ·  Desde {cabecera.fundado}
        </div>
      </div>
      <hr className="regla" />
      <nav className="limite nav">
        <Link href="/">Portada</Link>
        {cabecera.secciones.map((s) => (
          <Link key={s} href={`/seccion/${slugSeccion(s)}`}>
            {s}
          </Link>
        ))}
      </nav>
      <hr className="regla-gruesa" />
    </header>
  );
}

export function Pie() {
  const { cabecera, todas } = useCabecera();
  return (
    <footer className="pie">
      <div className="limite">
        <div className="pie-rejilla">
          <div>
            <div className="pie-masthead">{cabecera.nombre}</div>
            <p className="pie-lema">
              {cabecera.lema}. Edición de {cabecera.territorio}, con redacción propia y agenda propia.
            </p>
          </div>
          <div>
            <h5>Secciones</h5>
            <ul>
              {cabecera.secciones.map((s) => (
                <li key={s}>
                  <Link href={`/seccion/${slugSeccion(s)}`}>{s}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5>El grupo</h5>
            <ul>
              {todas.map((c) => (
                <li key={c.id}>
                  <span style={{ opacity: c.id === cabecera.id ? 1 : 0.82 }}>{c.nombre}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5>Corporativo</h5>
            <ul>
              <li><span>Aviso legal</span></li>
              <li><span>Política de privacidad</span></li>
              <li><span>Publicidad</span></li>
              <li><span>Contacto</span></li>
            </ul>
          </div>
        </div>

        <div className="nucleo">
          <h5>Una sola base técnica</h5>
          <p className="pie-lema" style={{ maxWidth: "62ch" }}>
            Las seis cabeceras comparten el mismo código y el mismo sistema de componentes. Lo único que
            cambia entre una y otra es un archivo de configuración con el logotipo, la paleta, la
            tipografía y las secciones.
          </p>
          <div className="nucleo-cifras">
            <div className="nucleo-cifra"><div className="n">6</div><div className="t">Cabeceras</div></div>
            <div className="nucleo-cifra"><div className="n">1</div><div className="t">Núcleo compartido</div></div>
            <div className="nucleo-cifra"><div className="n">0</div><div className="t">Plantillas duplicadas</div></div>
          </div>
        </div>

        <div className="pie-base">
          <span>© 2026 Grupo editorial. Todos los derechos reservados.</span>
          <span>Edición digital</span>
        </div>
        <p className="nota-mock">
          Los nombres de las cabeceras, los titulares, las firmas y los anunciantes que aparecen en esta
          página son ejemplos inventados para mostrar el funcionamiento del sistema. Ninguna cifra de las
          que se leen aquí corresponde a datos reales ni constituye una valoración económica.
        </p>
      </div>
    </footer>
  );
}
