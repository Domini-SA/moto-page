import { pricesFor } from './worksheet';

describe('planilha de preço', () => {
  it('sem comparáveis não mostra preço', () => {
    expect(pricesFor({ comps: ['', '', ''], condition: '-600' })).toBeNull();
  });

  it('média + ajuste, arredondado a US$ 100; walk-away ~6% abaixo', () => {
    // (14900 + 15400 + 15800) / 3 = 15366,67 − 600 = 14766,67 → 14800; 14800 × 0,94 = 13912 → 13900
    expect(pricesFor({ comps: ['14900', '15400', '15800'], condition: '-600' })).toEqual({
      asking: 14800,
      walkAway: 13900,
    });
  });

  it('ignora campos vazios e ajuste inválido', () => {
    expect(pricesFor({ comps: ['15000', '', ''], condition: '-' })).toEqual({ asking: 15000, walkAway: 14100 });
  });
});
