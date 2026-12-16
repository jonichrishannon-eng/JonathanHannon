export type TextTokenKind = 'plain' | 'gold' | 'italic' | 'code';

export interface StylizedToken {
  kind: TextTokenKind;
  text: string;
}

const TOKEN_REGEX = /\[\[(gold|italic|code):([^\]]+)\]\]/g;

/**
 * Parses easy-to-edit inline syntax such as:
 *   "A custom [[code:.poly]] syntax for [[gold:modular clarity]] and [[italic:elegance]]."
 * into strongly-typed tokens that Astro renders with automatic visual styling
 * and GSAP kinetic animation hooks.
 */
export function parseStylizedText(input: string): StylizedToken[] {
  const tokens: StylizedToken[] = [];
  let lastIndex = 0;

  for (const match of input.matchAll(TOKEN_REGEX)) {
    const matchIndex = match.index ?? 0;

    if (matchIndex > lastIndex) {
      tokens.push({
        kind: 'plain',
        text: input.slice(lastIndex, matchIndex),
      });
    }

    const kind = match[1] as TextTokenKind;
    const text = match[2];

    tokens.push({ kind, text });
    lastIndex = matchIndex + match[0].length;
  }

  if (lastIndex < input.length) {
    tokens.push({
      kind: 'plain',
      text: input.slice(lastIndex),
    });
  }

  return tokens;
}
