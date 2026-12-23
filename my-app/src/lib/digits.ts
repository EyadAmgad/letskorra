/** Arabic-Indic (٠-٩) and Persian (۰-۹) digits, and the Arabic decimal mark, to 0-9 and ".". */
export function toLatinDigits(text: string): string {
  return text
    .replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (c) => String(c.charCodeAt(0) - 0x06f0))
    .replace(/٫/g, '.');
}
