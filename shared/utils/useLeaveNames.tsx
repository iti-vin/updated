export const normalizeLeaveName = (sourceName?: string) => {
  if (!sourceName) return sourceName;

  const leaveTypes = [
    "Leave Without Pay",
    "Sick Leave",
    "Vacation Leave",
    "Personal Time Off",
    "Birthday Leave",
    "Emergency Leave",
    "Single Parent Leave",
    "Emergency Leave",
    "Paternity Leave",
    "Maternity Leave",
    "Magna Carta",
    "Bereavement Leave",
    "SSS Allocation Leave",
    "Service Incentive Leave",
  ];

  if (leaveTypes.includes(sourceName)) {
    return "Leave";
  }

  return sourceName;
};
