/*
 * Todo o texto do site (en-US, regra do projeto: copy em inglês, USD, só cartão).
 * Itens que o Figma marca como HIPÓTESE / A CONFIRMAR receberam valores fictícios com tom final.
 * Procure por "FICTÍCIO" para revisar antes de publicar.
 */

export const PRICE = 'US$ 57'; // FICTÍCIO — preço 3× ainda a confirmar pelo cliente
export const PRICE_SHORT = '$57';
export const PRICE_CENTS = 'US$ 57.00';
export const PRODUCT = 'Sell It Yourself — The Private Car Sale Kit'; // FICTÍCIO — título proposto
export const PRODUCT_SHORT = 'Sell It Yourself';
export const CONTACT = 'support@motorpage.net'; // FICTÍCIO — e-mail de suporte
export const REFUND_DAYS = 14; // FICTÍCIO — reembolso proposto
export const SISTER_SITE = 'https://testdrivehub.net';

export const nav = {
  brand: 'MotorPage',
  links: [
    { href: '#inside', label: "What's inside" },
    { href: '#sample', label: 'Sample' },
    { href: '#how', label: 'How it works' },
    { href: '#faq', label: 'FAQ' },
  ],
  cta: `Get the kit — ${PRICE_SHORT}`,
  ctaShort: PRICE_SHORT,
  skip: 'Skip to content',
};

export const cta = `Get the kit — ${PRICE}`;

export const hero = {
  sign: 'For sale',
  fields: [
    { label: 'Price', value: '$ you can defend' },
    { label: 'Call', value: 'this afternoon' },
    { label: 'Notes', value: '24 honest photos · 1 owner', short: '24 honest photos' },
  ],
  title: 'The private car sale kit.',
  body: 'Listing templates, a 24-shot photo list, a pricing worksheet and a bill of sale — everything to sell your car without a middleman.',
  bodyShort: 'Listing templates, a 24-shot photo list, a pricing worksheet and a bill of sale.',
  meta: `Instant download · Card only · ${REFUND_DAYS}-day refund`,
  shots: { n: '24', label: 'shots' },
  inside: 'Inside:',
  insideItems: [
    'Guide',
    'Pricing worksheet',
    '24-shot list',
    '6 listing templates',
    '20 buyer scripts',
    'Bill of sale',
    'Safe-payment checklist',
  ],
};

export const problem = {
  eyebrow: 'The problem',
  title: 'The instant offer is fast. It is rarely your best price.',
  body: 'Selling it yourself usually means more money — and more questions, photos, strangers and paperwork. The kit turns that into a checklist.',
  before: {
    title: 'Trade-in / instant offer',
    items: ['One visit, one number', 'Their price, their margin', 'No photos, no strangers'],
  },
  after: {
    title: 'Selling it yourself — with the kit',
    items: [
      'A price you can defend with comparables',
      '24 photos buyers actually check',
      'Scripts for every message, a bill of sale, safe payment',
    ],
  },
};

export type Tool = { n: string; title: string; body: string; tag: string; bonus?: boolean };

export const inside = {
  eyebrow: "What's inside",
  title: 'Eight tools and three bonuses.',
  body: 'Everything is fill-in-and-use — open it on your phone, print it, or copy it into your listing.',
  tools: [
    {
      n: '01',
      title: 'Guide (PDF + EPUB, ~70 pp)',
      body: 'Prepare, price, photograph, list and close — in order.',
      tag: 'PDF + EPUB',
    },
    {
      n: '02',
      title: 'Pricing worksheet',
      body: 'Comparables, condition adjustment, asking price and walk-away price.',
      tag: 'SHEETS + XLSX',
    },
    {
      n: '03',
      title: '24-shot photo list',
      body: 'Printable and phone-wallpaper versions, a diagram for every angle.',
      tag: 'PDF',
    },
    {
      n: '04',
      title: '6 listing templates',
      body: 'Sedan, SUV, truck, high-mileage, needs-work, first car.',
      tag: 'DOCX + TXT',
    },
    {
      n: '05',
      title: '20 buyer message scripts',
      body: 'From "still available?" to lowball offers and no-shows.',
      tag: 'PDF',
    },
    {
      n: '06',
      title: 'Seller test-drive rules',
      body: 'License photo, short route, who drives, insurance.',
      tag: 'PDF',
    },
    {
      n: '07',
      title: 'Bill of sale + state checklist',
      body: 'A generic template and what to confirm with your DMV. Not legal advice.',
      tag: 'PDF + DOCX',
    },
    {
      n: '08',
      title: 'Safe payment & meetup checklist',
      body: 'Where to meet and how to get paid, with official sources.',
      tag: 'PDF',
    },
    // FICTÍCIO — vídeo e áudio ainda a produzir; descritos como entregues.
    {
      n: '+',
      title: '12-min video: phone photo setup',
      body: 'Light, angles and backgrounds in a driveway.',
      tag: 'VIDEO',
      bonus: true,
    },
    {
      n: '+',
      title: '15-min audio: negotiation calls',
      body: 'Role-played buyer calls to rehearse before the phone rings.',
      tag: 'AUDIO',
      bonus: true,
    },
    {
      n: '+',
      title: '12 months of updates',
      body: 'New template and worksheet versions in your library.',
      tag: 'UPDATES',
      bonus: true,
    },
  ] satisfies Tool[],
};

export type Shot = { n: string; label: string; view: 'front-left' | 'side' | 'rear-right' | 'dash' | 'odo' | 'tire' };

export const sample = {
  eyebrow: 'A peek inside',
  title: 'Page 12 of the photo list, and the worksheet.',
  shots: [
    { n: '01', label: 'Front ¾ left', view: 'front-left' },
    { n: '02', label: 'Side profile', view: 'side' },
    { n: '03', label: 'Rear ¾ right', view: 'rear-right' },
    { n: '07', label: 'Dashboard', view: 'dash' },
    { n: '08', label: 'Odometer', view: 'odo' },
    { n: '11', label: 'Tire tread', view: 'tire' },
  ] satisfies Shot[],
  worksheet: {
    label: 'Pricing worksheet — excerpt (example fields)',
    rows: [
      { label: 'Comparable 1', value: 14900 },
      { label: 'Comparable 2', value: 15400 },
      { label: 'Condition adj.', value: -600 },
      { label: 'Asking price', value: 15200 },
      { label: 'Walk-away', value: 14300 },
    ],
    note: 'Example numbers. Your comparables come from listings near you.',
  },
};

export const how = {
  eyebrow: 'How it works',
  title: 'Five steps, one afternoon at a time.',
  steps: [
    { n: '1', title: 'Prepare', body: 'Title, records, keys and a clean car — the guide has the order.' },
    { n: '2', title: 'Price', body: 'Three comparables in the worksheet give you an asking and a walk-away price.' },
    { n: '3', title: 'Photograph', body: 'Shoot the 24-shot list in one go. Phone is enough.' },
    { n: '4', title: 'List & talk', body: 'Paste a template, answer messages with the scripts.' },
    { n: '5', title: 'Close safely', body: 'Meet in a safe place, get paid the safe way, sign the bill of sale.' },
  ],
};

export const audience = {
  eyebrow: 'Is it for you?',
  title: 'For people selling one car — not for dealers.',
  yes: {
    title: 'Yes, if you…',
    items: [
      'are selling your own used car in the US',
      'want more than the trade-in offer',
      'have never sold a car privately',
      'want scripts, not theory',
    ],
  },
  no: {
    title: 'Not for you if you…',
    items: [
      'flip cars for a living',
      'want someone else to sell it for you',
      'need legal advice for a complex title',
      'expect a guaranteed price',
    ],
  },
};

// FICTÍCIO — autor ainda não definido pelo cliente. Nome, bio e números são placeholders de tom final.
export const author = {
  eyebrow: 'Who wrote it',
  name: 'Megan Doyle',
  role: 'Sold 7 of her own cars privately · ex-auto-auction photographer',
  bio: 'Megan photographed cars for an auto auction for six years, then started selling her family’s cars herself. The kit is the folder she kept: the photo order, the price math, the messages she reuses and the paperwork she checks every time.',
  note: 'Real photo to come — no stock photos here.',
};

export const pricing = {
  eyebrow: 'The kit',
  title: 'One price. Everything included.',
  tagLabel: 'Complete kit · one-time',
  tagSub: `Card only · instant download · ${REFUND_DAYS}-day refund`,
  items: [
    '8 tools + 3 bonuses',
    'Instant access in your library',
    '12 months of updates',
    `${REFUND_DAYS}-day refund, no questions asked`,
  ],
  note: 'Secure checkout by 2thx. Card only. Prices in USD; sales tax may apply in your state.',
};

export const faq = {
  eyebrow: 'FAQ',
  title: 'Before you buy.',
  items: [
    {
      q: 'Does it work in my state?',
      a: 'Yes. The bill of sale is a generic template plus a checklist of what to confirm with your state DMV. It is not legal advice.',
    },
    {
      q: 'Can I sell a car that still has a loan?',
      a: 'Usually, yes. The guide has a section on payoff letters and how buyers and lenders typically handle the title transfer. Check the exact steps with your lender.',
    },
    {
      q: 'Is this for dealers?',
      a: 'No. It is written for people selling one or two of their own cars, not for businesses that sell cars regularly.',
    },
    {
      q: "What if I don't sell?",
      a: `You keep the worksheet and templates for the next try. And if the kit isn't for you, there is a ${REFUND_DAYS}-day refund — no questions asked.`,
    },
    {
      q: 'What formats are the files?',
      a: 'PDF and EPUB for the guide, Google Sheets and XLSX for the worksheet, DOCX and TXT for templates, MP4 and MP3 for the bonuses.',
    },
    {
      q: 'How do I get access?',
      a: `Right after payment you get an email with a sign-in link to your library. Lost it? Sign in with the same email or write to ${CONTACT}.`,
    },
  ],
};

export const finalCta = { title: 'Put the sign in the window.' };

export const footer = {
  legal: [
    { href: '/terms', label: 'Terms' },
    { href: '/privacy', label: 'Privacy' },
    { href: '/refund', label: 'Refund policy' },
  ],
  contact: `Contact: ${CONTACT}`,
  disclaimer: 'Educational content, not legal advice. Title and bill-of-sale rules vary by state — check your DMV.',
  sister: 'Buying your next car? → testdrivehub.net',
  copyright: '© 2026 MotorPage · motorpage.net',
};

export const stickyBar = { price: PRICE, sub: `${REFUND_DAYS}-day refund`, cta: 'Get the kit' };

export const checkout = {
  title: '2thx · Secure checkout',
  back: '← Back to the kit',
  steps: ['Kit', 'Review', 'Payment', 'Done'],
  reviewTitle: '02 · Review your order',
  reviewBody:
    "You'll be redirected to the secure hosted checkout (2thx · Stripe) to pay by card. The processor sends the receipt to your email; card details never pass through this site.",
  continue: 'Continue to payment',
  edit: 'Back',
  payTitle: '03 · Payment',
  payBody: "Payment is handled on the provider's hosted page. You'll come back here for your kit.",
  slot: 'Secure checkout · 2thx · Stripe',
  pay: `Pay ${PRICE}`,
  redirecting: 'Redirecting…',
  order: 'Order',
  included: 'Included',
  delivery: 'Delivery',
  deliveryValue: 'email · right after payment',
  total: 'Total',
  terms: ['By paying you agree to the ', 'terms of sale', ' and the ', 'refund policy', '.'],
  note: `Card only · Prices in USD · sales tax is calculated at checkout · ${REFUND_DAYS}-day refund`,
  error: 'We could not start the payment. Please try again in a moment.',
};

export const thanks = {
  sign: 'Sold.',
  signNote: 'To you — thanks!',
  title: "You're in. Your kit is ready.",
  order: (ref: string) => `Order ${ref} · payment processed, receipt sent by email`,
  steps: [
    'Check your email for the receipt and your access link.',
    'Open your library and download the guide.',
    'Start with the 24-shot list — it takes one afternoon.',
  ],
  cta: 'Open your library',
  help: `Didn't get the email? Check spam or write to ${CONTACT}.`,
  // Sem a referência devolvida pelo provedor não há como afirmar que houve pagamento (mesma regra do gta-vi).
  none: {
    sign: 'No order.',
    title: 'No order found.',
    body: 'We could not find a payment for this link. If you just paid, check your email for the receipt — or open your library with the email you used at checkout.',
    cta: 'Back to the kit',
  },
};

export type LibraryItem = {
  n: string;
  title: string;
  sub: string;
  action: 'download' | 'open' | 'watch' | 'listen';
  href?: string;
};

export const access = {
  eyebrow: 'Your library',
  updated: 'Your library · Updated 2026-10-31',
  signIn: {
    title: 'Sign in with the email you used at checkout.',
    label: 'Email',
    placeholder: 'you@email.com',
    submit: 'Email me a sign-in link',
    sending: 'Sending…',
    error: 'Enter the email you used at checkout.',
    note: 'We email you a one-time link — no password to remember. It expires in 24 hours.',
  },
  sent: {
    title: 'Check your inbox.',
    body: (email: string) => `We sent a sign-in link to ${email}. Open it on this device to see your library.`,
    demo: 'Open the demo link',
    resend: 'Use a different email',
    spam: 'Nothing after a minute? Check spam or promotions.',
  },
  expired: {
    title: 'That link has expired.',
    body: 'Sign-in links work once and last 24 hours. Ask for a new one — it takes a few seconds.',
    cta: 'Email me a new link',
  },
  empty: {
    title: 'Nothing here yet.',
    body: 'If you just paid, files can take a minute to appear. Refresh, or check you signed in with the checkout email.',
    refresh: 'Refresh',
    checking: 'Checking…',
    support: 'Contact support',
  },
  library: {
    title: `${PRODUCT_SHORT} — the kit`,
    signOut: 'Sign out',
    items: [
      { n: '01', title: 'Guide', sub: 'PDF + EPUB · ~70 pp', action: 'download' },
      {
        n: '02',
        title: 'Pricing worksheet',
        sub: 'Use it here, make a copy in Google Sheets or download XLSX',
        action: 'open',
        href: '/access/worksheet',
      },
      { n: '03', title: '24-shot photo list', sub: 'PDF + phone wallpaper', action: 'download' },
      { n: '04', title: 'Listing templates', sub: 'DOCX + TXT', action: 'download' },
      { n: '05', title: 'Buyer message scripts', sub: 'PDF', action: 'download' },
      { n: '06', title: 'Bill of sale + state checklist', sub: 'PDF + DOCX', action: 'download' },
      { n: '+', title: 'Video: phone photo setup', sub: '12 min · MP4 · captions', action: 'watch' },
      { n: '+', title: 'Audio: negotiation calls', sub: '15 min · MP3 · transcript', action: 'listen' },
    ] satisfies LibraryItem[],
    actions: { download: 'Download', open: 'Open', watch: 'Watch', listen: 'Listen' },
    preparing: 'Preparing…',
    ready: 'Ready ✓',
    failed: 'Download failed — retry',
    changelog: 'Changelog: v1.0 — launch, October 31, 2026.', // FICTÍCIO
  },
  worksheet: {
    back: '← Your library',
    title: 'Pricing worksheet',
    sub: 'Three comparables, one honest adjustment. Saved on this device.',
    comps: 'Comparable listings (similar year, trim and miles, near you)',
    compPh: 'e.g. 14900',
    condition: 'Condition adjustment',
    conditionHelp: 'Negative for dents, worn tires or missing records; positive for new tires or a recent service.',
    asking: 'Asking price',
    walkAway: 'Walk-away price',
    askingHelp: 'Average of comparables + adjustment, rounded to the nearest $100.',
    walkHelp: 'About 6% under asking — the lowest offer you accept before anyone calls.',
    empty: 'Add at least one comparable to see your prices.',
    reset: 'Clear worksheet',
    copy: 'Open the Google Sheets version',
  },
};

export const notFound = {
  sign: 'Not for sale',
  signNote: "(this page doesn't exist)",
  title: 'Wrong turn. The kit is one click away.',
  cta: 'Back to the kit',
};

type LegalDoc = { eyebrow: string; title: string; updated: string; sections: { h: string; p: string }[] };

// FICTÍCIO — textos legais-modelo; revisão jurídica fica fora do escopo (08).
export const legal: Record<string, LegalDoc> = {
  '/terms': {
    eyebrow: 'Terms',
    title: 'Terms of sale and use',
    updated: 'Last updated October 31, 2026',
    sections: [
      {
        h: 'What you are buying',
        p: `${PRODUCT} is a digital product: a guide, a worksheet, templates, checklists, scripts and media files, delivered through your online library.`,
      },
      {
        h: 'Personal license',
        p: 'Your purchase gives you a personal, non-transferable license. Use the templates for your own car sales; do not resell or republish the kit.',
      },
      {
        h: 'Not legal advice',
        p: 'The kit is educational. It is not legal, tax or financial advice. Title, bill-of-sale and disclosure rules vary by state — check with your DMV.',
      },
      {
        h: 'No guaranteed price',
        p: 'We do not promise a sale price or a sale timeline. Results depend on your car, your market and your buyers.',
      },
      {
        h: 'Payments',
        p: 'Payments are processed by 2thx in US dollars, by card only. We never receive or store your card number.',
      },
      { h: 'Contact', p: `Questions about these terms: ${CONTACT}.` },
    ],
  },
  '/privacy': {
    eyebrow: 'Privacy',
    title: 'Privacy policy',
    updated: 'Last updated October 31, 2026',
    sections: [
      {
        h: 'What we collect',
        p: 'Your email and name, to deliver the kit and send your receipt. Card details are handled entirely by our payment processor, 2thx.',
      },
      {
        h: 'Analytics without cookies',
        p: 'We count page views and clicks on the buy button with privacy-friendly analytics that do not use cookies.',
      },
      {
        h: 'Your worksheet stays on your device',
        p: 'The online pricing worksheet saves your numbers only in your browser. We never see them.',
      },
      { h: 'Emails', p: 'We send sign-in links, your receipt and kit updates. No newsletters unless you opt in.' },
      { h: 'Your rights', p: `Ask for a copy of your data or for its deletion at any time: ${CONTACT}.` },
    ],
  },
  '/refund': {
    eyebrow: 'Refund policy',
    title: `${REFUND_DAYS}-day refund, no questions asked`,
    updated: 'Last updated October 31, 2026',
    sections: [
      {
        h: 'How it works',
        p: `If the kit isn't for you, email ${CONTACT} within ${REFUND_DAYS} days of purchase with the email you used at checkout.`,
      },
      { h: 'No forms, no interview', p: "We don't ask why. You'll get a confirmation within two business days." },
      {
        h: 'Back to your card',
        p: 'The refund goes back to the same card. Depending on your bank, it can take 5–10 business days to appear.',
      },
      { h: 'Access after a refund', p: 'Your library is closed once the refund is processed.' },
    ],
  },
};
