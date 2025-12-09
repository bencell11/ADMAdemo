// Types pour ADMA Watch configurator

export type CaseOption = 'noir' | 'argente' | 'dore';
export type DialOption = 'noir' | 'bleu';
export type HandsOption = 'noires' | 'argentees' | 'dorees';
export type StrapOption = 'noir_blanc' | 'bleu_blanc' | 'noir_croco' | 'marron_croco' | 'bleu_croco' | 'caoutchouc_noir' | 'caoutchouc_bleu' | 'caoutchouc_orange';

export interface WatchConfig {
  caseOption: CaseOption;
  dialOption: DialOption;
  handsOption: HandsOption;
  strapOption: StrapOption;
}

export const defaultWatchConfig: WatchConfig = {
  caseOption: 'noir',
  dialOption: 'noir',
  handsOption: 'noires',
  strapOption: 'noir_blanc',
};

// Couleurs pour le rendu 3D basées sur les options ADMA
export const caseColors: Record<CaseOption, string> = {
  noir: '#1a1a1a',
  argente: '#c0c0c0',
  dore: '#d4af37',
};

export const dialColors: Record<DialOption, string> = {
  noir: '#0a0a0a',
  bleu: '#1e3a5f',
};

export const handsColors: Record<HandsOption, string> = {
  noires: '#1a1a1a',
  argentees: '#c0c0c0',
  dorees: '#d4af37',
};

export const strapColors: Record<StrapOption, { main: string; stitch: string }> = {
  noir_blanc: { main: '#1a1a1a', stitch: '#ffffff' },
  bleu_blanc: { main: '#1e3a5f', stitch: '#ffffff' },
  noir_croco: { main: '#1a1a1a', stitch: '#1a1a1a' },
  marron_croco: { main: '#5c4033', stitch: '#5c4033' },
  bleu_croco: { main: '#1e3a5f', stitch: '#1e3a5f' },
  caoutchouc_noir: { main: '#1a1a1a', stitch: '#1a1a1a' },
  caoutchouc_bleu: { main: '#1e4d7a', stitch: '#1e4d7a' },
  caoutchouc_orange: { main: '#d35400', stitch: '#d35400' },
};

// Labels en français
export const caseLabels: Record<CaseOption, string> = {
  noir: 'PVD Noir',
  argente: 'Acier',
  dore: 'Plaqué Or',
};

export const dialLabels: Record<DialOption, string> = {
  noir: 'Noir',
  bleu: 'Bleu',
};

export const handsLabels: Record<HandsOption, string> = {
  noires: 'Noires',
  argentees: 'Argentées',
  dorees: 'Dorées',
};

export const strapLabels: Record<StrapOption, string> = {
  noir_blanc: 'Cuir noir / couture blanche',
  bleu_blanc: 'Cuir bleu / couture blanche',
  noir_croco: 'Cuir noir croco',
  marron_croco: 'Cuir marron croco',
  bleu_croco: 'Cuir bleu croco',
  caoutchouc_noir: 'Caoutchouc noir',
  caoutchouc_bleu: 'Caoutchouc bleu',
  caoutchouc_orange: 'Caoutchouc orange',
};

// URLs des images pour les miniatures du configurateur
export const caseImages: Record<CaseOption, string> = {
  noir: 'https://cdn.shopify.com/s/files/1/0894/9819/0167/files/Cadran_noir-removebg-preview.png?v=1746658786',
  argente: 'https://cdn.shopify.com/s/files/1/0894/9819/0167/files/Cadran_argente-removebg-preview.png?v=1746726796',
  dore: 'https://cdn.shopify.com/s/files/1/0894/9819/0167/files/cadran_dore.jpg?v=1746812253',
};

export const dialImages: Record<DialOption, string> = {
  noir: 'https://cdn.shopify.com/s/files/1/0894/9819/0167/files/Design_sans_titre_12.png?v=1747520364',
  bleu: 'https://cdn.shopify.com/s/files/1/0894/9819/0167/files/Design_sans_titre_9.png?v=1747520364',
};

export const handsImages: Record<HandsOption, string> = {
  noires: 'https://cdn.shopify.com/s/files/1/0894/9819/0167/files/Design_sans_titre_14.png?v=1747521436',
  argentees: 'https://cdn.shopify.com/s/files/1/0894/9819/0167/files/Design_sans_titre_13.png?v=1747521436',
  dorees: 'https://cdn.shopify.com/s/files/1/0894/9819/0167/files/Design_sans_titre_15.png?v=1747521504',
};

export const strapImages: Record<StrapOption, string> = {
  noir_blanc: 'https://cdn.shopify.com/s/files/1/0894/9819/0167/files/Design_sans_titre_20.png?v=1747865387',
  bleu_blanc: 'https://cdn.shopify.com/s/files/1/0894/9819/0167/files/Design_sans_titre_17.png?v=1747865386',
  noir_croco: 'https://cdn.shopify.com/s/files/1/0894/9819/0167/files/Design_sans_titre_20.png?v=1747865387',
  marron_croco: 'https://cdn.shopify.com/s/files/1/0894/9819/0167/files/Design_sans_titre_18_0902f7a7-8cba-436c-99ae-008d9dcb6f81.png?v=1747865385',
  bleu_croco: 'https://cdn.shopify.com/s/files/1/0894/9819/0167/files/Design_sans_titre_19.png?v=1747865388',
  caoutchouc_noir: 'https://cdn.shopify.com/s/files/1/0894/9819/0167/files/Design_sans_titre_44.png?v=1759571667',
  caoutchouc_bleu: 'https://cdn.shopify.com/s/files/1/0894/9819/0167/files/Design_sans_titre_45.png?v=1759571763',
  caoutchouc_orange: 'https://cdn.shopify.com/s/files/1/0894/9819/0167/files/Design_sans_titre_46.png?v=1759572011',
};
