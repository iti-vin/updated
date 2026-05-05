export const convertNegativeToZero = (value: number): number => {
  return value < 0 ? 0 : value;
};

export const truncateToTenths = (value: number): number => {
  return Math.floor(value * 10) / 10;
};

export const formatTenths = (value?: number | null): string => {
  if (value == null || isNaN(value)) return "";

  const truncated = truncateToTenths(value);

  return Number.isInteger(truncated) ? truncated.toString() : truncated.toFixed(1);
};
