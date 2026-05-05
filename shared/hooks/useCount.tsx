/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

/**
 * @const calculateTwoDate
 * @param dateRange - an Array containing two Dates; Start and End Date.
 * @returns {number} Total number of days between those two dates.
 */
const calculateTwoDate = (dateRange: [string | null, string | null], amount: number): string => {
  const [start, end] = dateRange;

  if (!start || !end) return "";

  const startDate = new Date(start);
  const endDate = new Date(end);

  // Guard against invalid dates
  if (isNaN(startDate.getTime()) || isNaN(endDate.getTime()) || amount == undefined) {
    return "0";
  }

  const diffMs = endDate.getTime() - startDate.getTime();

  if (diffMs < 0) return "0";

  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24)) + 1;

  const totalDays = days * amount;

  return `${totalDays} day${totalDays > 1 ? "s" : ""}`;
};

/**
 * @const calculateTwoTime
 * @param {string} timeIn  - The starting time in "HH:mm" format.
 * @param {string} timeOut - The starting time out "HH:mm" format.
 * @returns {number} Total number of hours between those two time.
 */
const calculateTwoTime = (timeIn: string, timeOut: string): number => {
  if (!timeIn || !timeOut) return 0;

  // Splitting the time from "00:00"(HH:mm) to "00"(HH)
  const parseTime = (time: string) => {
    const [hours, minutes] = time.split(":").map(Number);
    return hours + minutes / 60; // Convert to decimal format
  };

  // Parsing to split the time
  const start = parseTime(timeIn);
  const end = parseTime(timeOut);

  let totalHours = end - start;
  if (totalHours < 0) totalHours += 24; // Handle cases where TimeOut is on the next day

  // returning the float total hourse
  return parseFloat(totalHours.toFixed(2));
};

/**
 * @const calculateHours
 * @param {string} timeIn  - The starting time in "HH:mm" format.
 * @param {string} timeOut - The starting time out "HH:mm" format.
 * @returns {number} Total number of hours between those two time.
 */
function calculateHours(dateFrom: string, dateTo: string): number {
  const start = new Date(dateFrom);
  const end = new Date(dateTo);

  const diffMs = end.getTime() - start.getTime();
  const diffHours = diffMs / (1000 * 60 * 60);

  return diffHours;
}

const calculateCredits = (dateRange: [string | null, string | null], amount: number): number => {
  const [start, end] = dateRange;

  if (!start || !end) return 0;

  const startDate = new Date(start);
  const endDate = new Date(end);

  // Guard against invalid dates
  if (isNaN(startDate.getTime()) || isNaN(endDate.getTime()) || amount == undefined) {
    return 0;
  }

  const diffMs = endDate.getTime() - startDate.getTime();

  if (diffMs < 0) return 0;

  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24)) + 1;

  const totalDays = days * amount;

  return totalDays;
};

export { calculateHours, calculateTwoDate, calculateTwoTime, calculateCredits };
