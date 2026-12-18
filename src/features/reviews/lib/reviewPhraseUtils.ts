const escapeRegExp = (phrase: string) => {
  return phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};

export const createPhraseRegex = (phrase: string) => {
  const escapedPhrase = escapeRegExp(phrase);
  return new RegExp(`(^|\\s)${escapedPhrase}(?=$|\\s|[,;:])`);
};

export const isPhraseSelected = (comment: string, phrase: string) => {
  const phraseRegex = createPhraseRegex(phrase);
  return phraseRegex.test(comment);
};
