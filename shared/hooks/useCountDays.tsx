export default function countDays(dateFrom: string, dateTo: string): number {
  const from = new Date(dateFrom);
  const to = new Date(dateTo);

  // Ensure both are valid dates
  if (isNaN(from.getTime()) || isNaN(to.getTime())) {
    // throw new Error("Invalid date format");
    return 0;
  }

  // Get difference in milliseconds
  const diffTime = to.getTime() - from.getTime();

  // Convert to days
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  // Add +1 so count starts at 1
  return diffDays;
}
