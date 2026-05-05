export const camelCaseToTwoWordPascalCase = (text?: string): string => {
  return text!.replace(/([A-Z])/g, " $1").replace(/^./, (char: string) => char.toUpperCase());
};

export const upperCaseToCapitalize = (text?: string): string => {
  return text!.toLowerCase().replace(/\b\w/g, (char: string) => char.toUpperCase());
};
