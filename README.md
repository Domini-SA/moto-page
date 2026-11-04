# MotorPage — site (Sell It Yourself)

Landing page, checkout e biblioteca do infoproduto "Sell It Yourself — The Private Car Sale Kit",
na direção visual aprovada **A — For Sale Sign**. Mesmo molde e stack do `ler-amanha` e do `test-drive-hub`.
Fonte do design: as telas exportadas em `figma/` (00–09: estratégia, sitemap, direções, 06 Website Design, 07 Design System).

Copy do site em **en-US**, preço em USD, só cartão (regra do projeto). Comentários de código em pt-BR.

## Rodar

```bash
npm install        # o .npmrc já liga legacy-peer-deps
npm run dev        # http://localhost:5194
npm run checkout   # endpoint de pagamento em :8787 (o Vite proxia /api/* para ele)
npm run build      # tsc + vite build → dist/
npm run lint && npm run typecheck && npm test
```

## Stack

React 19 · Vite 8 · TypeScript (strict) · Tailwind CSS v4 · **Framer Motion** (`motion/react`) · fontes self-hosted
(@fontsource: Anton, Archivo variável, Permanent Marker).

## Telas

| Rota | Tela do Figma (06) | Estados |
| --- | --- | --- |
| `/` | Home — desktop / mobile | adesivo FOR SALE "batido", campos a marcador, amostra (shot list + planilha), FAQ, sticky buy bar (mobile) |
| `/checkout` | Checkout 2thx | revisar pedido → pagar (redireciona para a página hospedada) · redirecionando · erro ao iniciar |
| `/thanks` | /thanks — desktop / mobile | `?ref=` → adesivo "SOLD." + nº do pedido · sem `ref` → "No order found" |
| `/access` | /access — deslogado / biblioteca / vazia | entrar → link enviado → biblioteca; link expirado; download falhou |
| `/access/worksheet` | (item 02 da biblioteca) | planilha de preço interativa, salva no aparelho |
| `/terms` `/privacy` `/refund` | Legal | |
| qualquer outra | 404 | adesivo branco "NOT FOR SALE" |

URLs de demonstração: `/access?token=demo` (link válido), `/access?token=expired`, `/access?order=pending` (biblioteca vazia),
`/access?download=fail` (download falha), `/thanks?ref=MP-DEMO` (retorno do pagamento).

## Onde mexer

| O quê | Onde |
| --- | --- |
| Todo o texto do site | `src/shared/content.ts` |
| Cores, tipos e breakpoints | `src/styles.css` (`@theme`) |
| Tokens de motion (slap, escrita, pop) | `src/shared/motion/tokens.ts` |
| Componentes do 07 (Button, Sticker, Marker field, Price tag, FAQ item, Content row…) | `src/shared/design-system/components/` |
| Regra da planilha de preço | `src/features/access/worksheet.ts` |

## Motion — "Peel & Slap" (Framer Motion)

Valores da tabela do 07: `fast 150 ms`, `base 240 ms`, `slow 420 ms`, `signature 600 ms`; ease signature `(.2, 1.4, .4, 1)`.

- **Hero (0 → 1,6 s):** o adesivo FOR SALE é batido no vidro (420 ms, squash −6% de altura, 150 ms de atraso) e assenta a −3°;
  o marcador escreve PRICE, CALL e NOTES (600 ms cada, stagger 250 ms); o adesivo "24 shots" entra em 1,5 s com overshoot.
- **CTA:** no hover/foco o canto inferior direito "descola" (220 ms).
- **Scroll:** itens de "What's inside" entram com slap leve (360 ms, stagger 90 ms); números da planilha-amostra contam
  até o valor (800 ms, stagger 120 ms); etiqueta de preço e faixa final são batidas ao entrar.
- **/thanks e 404:** adesivo batido uma vez.
- **Camada extra (v0.3):**
  - hero — parallax leve dos reflexos do vidro; o adesivo inclina seguindo o mouse (`tilt`, só mouse) e o canto descola no hover (`peel`); "24 shots" balança no hover;
  - problema — o cartão branco desliza, o laranja é batido ao entrar e os itens são escritos a marcador um a um (`MarkerText`);
  - kit — no hover da linha o número inclina, o título anda e a etiqueta descola;
  - amostra — cada diagrama desenha o carro, a câmera "pinga" e o cone de visão abre; o cartão levanta no hover;
  - como funciona — uma linha se desenha ligando os passos e cada adesivo é batido em sequência;
  - público — os cartões entram pelos lados e os itens em cascata; autora — rabisco a marcador sob o nome (`MarkerUnderline`);
  - preço — os ✓ são desenhados a marcador; faixa final — cada palavra é batida como adesivo.
  - Nada pisca nem fica em loop (regra do 07); tudo vira quadro estático com "reduzir movimento".
- **Acessibilidade:** texto e CTA são HTML desde o primeiro paint (LCP); valores escritos a marcador e números estão no DOM
  desde o início. `MotionConfig reducedMotion="user"` + os componentes mostram o quadro final estático com "reduzir movimento".

## Conteúdo fictício

Itens marcados como HIPÓTESE / A CONFIRMAR no Figma (preço, título, autora, contato, reembolso, vídeo/áudio, changelog,
textos legais) estão com **valores fictícios de tom final**. Procure por `FICTÍCIO` em `src/shared/content.ts` antes de publicar.
Os números da planilha-amostra da home estão rotulados como "example fields" (regra do tom de voz: número só com fonte ou como exemplo).

## Pagamento (2thx · Dominipay / Stripe Connect) — mesmo molde do gta-vi

A cobrança nasce no endpoint Node `server/checkout.mjs`, que chama a API do Dominipay
(`POST /api/wallet/deposit/payment`) e devolve o `checkout_url` da página hospedada do Stripe
Connect. O browser nunca vê `token`/`secret` e nenhum dado de cartão passa pelo site.

1. `/checkout`: o comprador revisa o pedido e clica **Pay** → `POST /api/checkout` com `{ product: 'kit', ref }`.
2. O servidor monta `{ token, secret, amount, method_pay: 'card', postback, return_url }` e redireciona para o `checkout_url`.
3. O provedor devolve para `/thanks?ref=<pedido>`. Sem `ref` (ou `session_id`), `/thanks` mostra "No order found".
4. O `postback` aponta para `/api/webhook`, que hoje só registra o recebimento — liberar a biblioteca (`/access`) entra ali.

```bash
cp .env.example .env   # preencha DOMINIPAY_TOKEN, DOMINIPAY_SECRET e PUBLIC_SITE_URL
npm run checkout       # sobe o endpoint em :8787 (lê o .env)
npm run dev            # /api/* é proxiado para :8787 (também no npm run preview)
```

Sem as credenciais o endpoint responde `503 not_configured` e o checkout mostra um erro genérico — nada é cobrado.
O valor é definido no servidor (`PRICES` em `server/checkout.mjs`), não no cliente: o preço enviado pelo browser
é ignorado. Ao mudar `PRICE` em `src/shared/content.ts`, atualize os dois.

Em produção, o nginx faz `location /api/ → 127.0.0.1:8787` (ver `deploy/motor-page.conf`) e o processo roda sob
systemd/supervisor.

## Diferenças conscientes em relação ao 08

- O 08 propõe Astro + ≤ 45 KB de JS de motion (~3 KB próprios na direção A); aqui seguimos o molde dos outros sites
  (React + Framer Motion), ~150 KB gzip no total.
- "How it works" (5 passos) entrou na home a partir do sitemap 04 e do link do nav — não há frame desenhado para ela no 06.
