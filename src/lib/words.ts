/**
 * Word counts for markdown bodies (notes and writing).
 *
 * Counts prose only: fenced code blocks, HTML tags, image embeds and bare URLs are dropped, and a
 * link counts as its visible text. Each CJK character counts as one word, the usual convention
 * for Chinese and Japanese text.
 */
const CJK = /[㐀-䶿一-鿿豈-﫿぀-ヿ]/g;
const WORD = /[\p{L}\p{N}]+(?:['’.\-][\p{L}\p{N}]+)*/gu;

export function countWords(markdown = ''): number {
  const text = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/~~~[\s\S]*?~~~/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/https?:\/\/\S+/g, ' ');
  const cjk = text.match(CJK)?.length ?? 0;
  const words = text.replace(CJK, ' ').match(WORD)?.length ?? 0;
  return cjk + words;
}

/** "1 word", "1,240 words" */
export function formatWords(n: number): string {
  return `${n.toLocaleString('en-US')} ${n === 1 ? 'word' : 'words'}`;
}

/** Shorter form for tight spaces: "860 words", "12.4k words" */
export function formatWordsShort(n: number): string {
  if (n < 1000) return formatWords(n);
  const k = n / 1000;
  return `${k >= 100 ? Math.round(k) : k.toFixed(1).replace(/\.0$/, '')}k words`;
}

/** Rough reading time at ~220 words per minute. */
export function readingTime(words: number): string {
  return `${Math.max(1, Math.round(words / 220))} min read`;
}
