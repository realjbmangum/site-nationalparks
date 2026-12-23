/**
 * Shop search helpers. Keep the raw input string intact while typing;
 * trim and tokenize only when matching or writing the URL.
 */

export function normalizeSearchQuery(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ');
}

export function searchTokens(raw: string): string[] {
  return normalizeSearchQuery(raw)
    .toLowerCase()
    .split(' ')
    .map((token) => token.replace(/[^a-z0-9]+/g, ''))
    .filter((token) => token.length > 0);
}

export function matchesSearch(haystack: string, raw: string): boolean {
  const normalized = normalizeSearchQuery(raw);
  if (!normalized) return true;

  const tokens = searchTokens(raw);
  // Punctuation-only queries such as "&" must not match the whole catalog.
  if (tokens.length === 0) return false;

  const hay = haystack.toLowerCase();
  return tokens.every((token) => hay.includes(token));
}

/**
 * Simulate key-by-key typing. The displayed value is the raw keystrokes;
 * matching uses the trimmed token list. The input value is never rewritten.
 */
export function typeSearchQuery(text: string): {
  displayed: string;
  tokens: string[];
} {
  let displayed = '';
  for (const character of text) {
    displayed += character;
  }
  return {
    displayed,
    tokens: searchTokens(displayed),
  };
}
