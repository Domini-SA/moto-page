/*
 * Planilha de preço (versão web do item 02): fica só no aparelho (localStorage).
 * Regra do guia: média dos comparáveis + ajuste de condição, arredondada a US$ 100;
 * o preço mínimo ("walk-away") fica ~6% abaixo do anúncio, também arredondado.
 */
const KEY = 'motorpage:worksheet';

export type WorksheetState = { comps: string[]; condition: string };

export const EMPTY_WORKSHEET: WorksheetState = { comps: ['', '', ''], condition: '' };

export function readWorksheet(): WorksheetState {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? { ...EMPTY_WORKSHEET, ...(JSON.parse(raw) as WorksheetState) } : EMPTY_WORKSHEET;
  } catch {
    return EMPTY_WORKSHEET;
  }
}

export function writeWorksheet(ws: WorksheetState) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(ws));
  } catch {
    // Sem storage: a planilha funciona, só não lembra depois.
  }
}

const round100 = (n: number) => Math.round(n / 100) * 100;

export function pricesFor(ws: WorksheetState): { asking: number; walkAway: number } | null {
  const comps = ws.comps.map((c) => Number.parseInt(c, 10)).filter((n) => Number.isFinite(n) && n > 0);
  if (comps.length === 0) return null;
  const avg = comps.reduce((a, b) => a + b, 0) / comps.length;
  const adj = Number.parseInt(ws.condition, 10);
  const asking = round100(avg + (Number.isFinite(adj) ? adj : 0));
  if (asking <= 0) return null;
  return { asking, walkAway: round100(asking * 0.94) };
}
