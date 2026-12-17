/** Gerador lorem ipsum determinístico (Guidelines §12). Nunca excede maxChars; corta em fronteira de palavra. */
const WORDS = (
  'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore ' +
  'magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo ' +
  'consequat duis aute irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur excepteur sint ' +
  'occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum curabitur pretium ' +
  'tincidunt lacus nulla gravida orci a odio nullam varius turpis et commodo pharetra est eros bibendum elit nec ' +
  'luctus magna felis sollicitudin mauris integer in mauris eu nibh euismod gravida vestibulum ante primis'
).split(' ');

export type LoremMode = 'title' | 'sentence' | 'paragraph';

/** PRNG mulberry32: mesmo seed → mesma sequência. */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function lorem(maxChars: number, opts: { seed?: number; mode?: LoremMode } = {}): string {
  const { seed = 1, mode = 'sentence' } = opts;
  const rand = rng(seed);
  const end = mode === 'title' ? '' : '.';
  const budget = maxChars - end.length;
  const out: string[] = [];
  let len = 0;
  let sentenceLen = 0;
  for (let i = 0; i < 400; i++) {
    let w = WORDS[Math.floor(rand() * WORDS.length)] ?? 'lorem';
    if (out.length === 0) w = cap(w);
    // Em parágrafos, quebra frases a cada ~9–14 palavras.
    const newSentence = mode === 'paragraph' && sentenceLen >= 9 + Math.floor(rand() * 6);
    const sep = out.length === 0 ? '' : newSentence ? '. ' : ' ';
    if (newSentence) { w = cap(w); sentenceLen = 0; }
    const next = len + sep.length + w.length;
    if (next > budget) break;
    out.push(sep + w);
    len = next;
    sentenceLen++;
  }
  const text = out.join('') || 'Lorem'.slice(0, Math.max(1, budget));
  return (text + end).slice(0, maxChars);
}

/** Usa 90% do limite (margem de 10% para a copy real). */
export const fit = (max: number) => Math.floor(max * 0.9);
