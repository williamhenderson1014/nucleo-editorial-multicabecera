export type IdCabecera =
  | "norte" | "costa" | "centro" | "levante" | "capital" | "horizonte";

export interface Cabecera {
  id: IdCabecera;
  nombre: string;
  articulo: string;
  territorio: string;
  lema: string;
  fundado: string;
  secciones: string[];
}

export const CABECERAS: Cabecera[] = [
  {
    id: "norte",
    nombre: "Diario Norte",
    articulo: "el",
    territorio: "Asturias y Cantabria",
    lema: "La cornisa, contada desde dentro",
    fundado: "1994",
    secciones: ["Política", "Economía", "Local", "Cultura", "Deportes"],
  },
  {
    id: "costa",
    nombre: "Diario Costa",
    articulo: "el",
    territorio: "Alicante y la Marina",
    lema: "Lo que pasa en la orilla y tierra adentro",
    fundado: "2001",
    secciones: ["Política", "Economía", "Local", "Cultura", "Deportes"],
  },
  {
    id: "centro",
    nombre: "Diario Centro",
    articulo: "el",
    territorio: "Castilla y la meseta",
    lema: "El campo, la ciudad y lo que hay en medio",
    fundado: "1987",
    secciones: ["Política", "Economía", "Local", "Cultura", "Deportes"],
  },
  {
    id: "levante",
    nombre: "Diario Levante",
    articulo: "el",
    territorio: "Valencia y la huerta",
    lema: "Crónica diaria del este",
    fundado: "1979",
    secciones: ["Política", "Economía", "Local", "Cultura", "Deportes"],
  },
  {
    id: "capital",
    nombre: "Diario Capital",
    articulo: "el",
    territorio: "Madrid",
    lema: "La ciudad, hora a hora",
    fundado: "2008",
    secciones: ["Política", "Economía", "Local", "Cultura", "Deportes"],
  },
  {
    id: "horizonte",
    nombre: "Diario Horizonte",
    articulo: "el",
    territorio: "Andalucía interior",
    lema: "Mirar más lejos que la noticia",
    fundado: "2013",
    secciones: ["Política", "Economía", "Local", "Cultura", "Deportes"],
  },
];

export const porId = (id: string): Cabecera =>
  CABECERAS.find((c) => c.id === id) ?? CABECERAS[0];
