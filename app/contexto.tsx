"use client";

import { createContext, useContext, useMemo, useState, ReactNode } from "react";
import { CABECERAS, Cabecera, IdCabecera, porId } from "./cabeceras";

interface Valor {
  cabecera: Cabecera;
  cambiar: (id: IdCabecera) => void;
  todas: Cabecera[];
}

const Ctx = createContext<Valor | null>(null);

export function ProveedorCabecera({ children }: { children: ReactNode }) {
  const [id, setId] = useState<IdCabecera>("norte");
  const valor = useMemo<Valor>(
    () => ({ cabecera: porId(id), cambiar: setId, todas: CABECERAS }),
    [id]
  );
  return (
    <Ctx.Provider value={valor}>
      <div className="envoltorio" data-cabecera={id}>
        {children}
      </div>
    </Ctx.Provider>
  );
}

export function useCabecera(): Valor {
  const v = useContext(Ctx);
  if (!v) throw new Error("useCabecera fuera del proveedor");
  return v;
}
