export const getIndefiniteArticle = (word: string) => {
  if (!word) return "a";

  const firstChar = word.trim().charAt(0).toLowerCase();
  const vowels = ["a", "e", "i", "o", "u"];

  return vowels.includes(firstChar) ? "an" : "a";
};
