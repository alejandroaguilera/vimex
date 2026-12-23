"use client";
import { useMemo } from "react";

type Pieza = { id: string; nombre: string; diametroCm: number | null; alturaCm: number | null };

/** Dibuja las medidas de un producto a escala real entre sí, con regla en centímetros. */
export function Escala({ forma, piezas, elegida, onElegir }: { forma: string; piezas: Pieza[]; elegida: string; onElegir: (id: string) => void }) {
  const con = useMemo(() => piezas.filter((p) => p.diametroCm && p.alturaCm) as (Pieza & { diametroCm: number; alturaCm: number })[], [piezas]);
  if (con.length < 2) return null;
  const alto = Math.max(...con.map((p) => p.alturaCm)), sep = Math.max(2.5, alto * 0.06);
  const ancho = con.reduce((n, p) => n + p.diametroCm + sep, sep);
  const fs = alto * 0.062 * Math.max(1, ancho / (alto * 2)), regla = fs * 1.6;
  let x = regla + sep;
  const pos = con.map((p) => { const r = { ...p, x }; x += p.diametroCm + sep; return r; });
  const techo = alto * 0.14, base = techo + alto, paso = alto > 30 ? 10 : 5;
  const act = pos.find((p) => p.id === elegida);
  return (
    <svg viewBox={`0 0 ${x} ${base + fs * 1.9}`} className="block w-full select-none" role="img" aria-label="Comparación de medidas a escala">
      {Array.from({ length: Math.floor(alto / paso) + 1 }, (_, i) => i * paso).map((cm) => (
        <g key={cm}>
          <line x1={regla} x2={x} y1={base - cm} y2={base - cm} stroke="#cddcdf" strokeWidth={alto * 0.004} />
          <text x={regla - alto * 0.02} y={base - cm + fs * 0.35} fontSize={fs} textAnchor="end" fill="#5c5a73">{cm}</text>
        </g>
      ))}
      {pos.map((p) => {
        const on = p.id === elegida, w = p.diametroCm, h = p.alturaCm, y = base - h, c = p.x + w / 2, ry = w * 0.11, s = alto * (on ? 0.012 : 0.007);
        const color = on ? "#b5146c" : "#4d6b73", fill = on ? "#22a9e64d" : "#22a9e614";
        const boca = w * 0.36;
        return (
          <g key={p.id} onClick={() => onElegir(p.id)} className="cursor-pointer">
            <rect x={p.x - sep / 2} y={0} width={w + sep} height={base + fs * 2} fill="transparent" />
            {forma === "pecera" ? (
              <>
                <path d={`M${c - boca} ${y} C${p.x - w * 0.12} ${y + h * 0.3} ${p.x - w * 0.02} ${base - h * 0.12} ${c - w * 0.24} ${base} H${c + w * 0.24} C${p.x + w * 1.02} ${base - h * 0.12} ${p.x + w * 1.12} ${y + h * 0.3} ${c + boca} ${y}`} fill={fill} stroke={color} strokeWidth={s} />
                <ellipse cx={c} cy={y} rx={boca} ry={h * 0.045} fill="#fff8" stroke={color} strokeWidth={s} />
              </>
            ) : (
              <>
                <path d={`M${p.x} ${y + ry} V${base - ry} A${w / 2} ${ry} 0 0 0 ${p.x + w} ${base - ry} V${y + ry}`} fill={fill} stroke={color} strokeWidth={s} />
                <ellipse cx={c} cy={y + ry} rx={w / 2} ry={ry} fill="#fff8" stroke={color} strokeWidth={s} />
              </>
            )}
          </g>
        );
      })}
      {act && <text x={Math.min(x - fs * 4.5, Math.max(regla + fs * 4.5, act.x + act.diametroCm / 2))} y={base + fs * 1.5} fontSize={fs} fontWeight="700" textAnchor="middle" fill="#b5146c">{act.diametroCm} × {act.alturaCm} cm</text>}
    </svg>
  );
}
