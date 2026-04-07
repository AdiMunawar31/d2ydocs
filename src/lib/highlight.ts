/**
 * Simple syntax highlight tokens.
 * In production, integrate Shiki or Prism.
 */
export interface HighlightToken {
  text: string;
  className?: string;
}

const KEYWORDS = [
  'const', 'let', 'var', 'function', 'return', 'import', 'export',
  'default', 'from', 'if', 'else', 'class', 'interface', 'type',
  'extends', 'implements', 'new', 'this', 'true', 'false', 'null',
  'undefined', 'async', 'await',
];

const JSX_TAGS = /(<\/?[A-Za-z][A-Za-z0-9]*)/g;
const STRINGS = /(["'`])(?:(?=(\\?))\2.)*?\1/g;

export function highlightCode(code: string, _language: string = 'tsx'): string {
  let result = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Highlight strings
  result = result.replace(
    /(&quot;|&#39;|`)(.*?)\1/g,
    '<span class="text-emerald-400">$&</span>'
  );

  // Highlight keywords
  KEYWORDS.forEach((kw) => {
    const regex = new RegExp(`\\b(${kw})\\b`, 'g');
    result = result.replace(
      regex,
      `<span class="text-primary-fixed">$1</span>`
    );
  });

  return result;
}
