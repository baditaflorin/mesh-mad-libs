export function parseSlots(template: string): string[] {
  const out: string[] = [];
  const re = /\{([^}]+)\}/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(template))) out.push(m[1]!);
  return out;
}

/** "a" or "an" goes by the sound: an hour, a unicorn. */
export function article(word: string): "a" | "an" {
  const w = word.trim().toLowerCase();
  if (/^(hour|honest|hono|heir)/.test(w)) return "an";
  if (/^(uni(?![nm])|us[ei]|eu|ewe|ufo|uk\b|one\b|once)/.test(w)) return "a";
  return /^[aeiou]/.test(w) ? "an" : "a";
}

export const withArticle = (word: string) => `${article(word)} ${word}`;

/** Put the words into the blanks; an "a" or "an" right before a blank follows the word. */
export function renderStory(template: string, slots: string[]): string {
  let i = 0;
  return template.replace(/(\b(an?)(\s+))?\{[^}]+\}/gi, (_all, _lead, a?: string, gap?: string) => {
    const word = slots[i++] ?? "___";
    if (!a) return word;
    const right = article(word);
    return `${a[0] === "A" ? right.replace("a", "A") : right}${gap}${word}`;
  });
}
