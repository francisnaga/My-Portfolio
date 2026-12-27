/** What the first script did: fix the capital letters. */
export const titleCase = (text) => text.replace(/(^|[\s'-])(\p{L})/gu, (_, gap, letter) => gap + letter.toUpperCase());
