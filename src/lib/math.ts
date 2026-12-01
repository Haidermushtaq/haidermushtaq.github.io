/** Deterministic FNV-1a hash → stable numbers across server and client renders. */
export function hash(str: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** hash → [0, 1) */
export const unit = (str: string) => hash(str) / 2 ** 32;

/** A toy token id in a GPT-2-sized vocabulary. */
export const tokenId = (tok: string) => hash(tok) % 50257;

export function softmax(xs: number[], temperature = 1): number[] {
  const m = Math.max(...xs);
  const ex = xs.map((x) => Math.exp((x - m) / temperature));
  const s = ex.reduce((a, b) => a + b, 0);
  return ex.map((e) => e / s);
}

/**
 * Toy attention row for token i over all tokens: mixes a stable pseudo-random
 * affinity with a locality bias. Illustrative only — not from a real model.
 */
export function attentionRow(tokens: string[], i: number): number[] {
  const scores = tokens.map((t, j) => {
    const affinity = unit(`${tokens[i]}→${t}:${j}`) * 3.2;
    const locality = 1.6 / (1 + Math.abs(i - j));
    const punct = /^[\s]*[.,;:!?]$/.test(t) ? -1.2 : 0;
    return affinity + locality + punct;
  });
  return softmax(scores, 0.7);
}

export function parseTokens(headline: string): string[] {
  return headline.split("|").filter((t) => t.length > 0);
}

export function plainText(tokens: string[]) {
  return tokens.join("");
}
