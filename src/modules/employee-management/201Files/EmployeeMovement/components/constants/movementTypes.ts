/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

export const movementTypes = [
  { key: "regularization", label: "Regularization" },
  { key: "resignation", label: "Resignation" },
  { key: "promotion", label: "Promotion" },
  { key: "termination", label: "Termination" },
  { key: "transfer", label: "Transfer" },
  { key: "endOfContract", label: "End of Contract" },
  { key: "salaryAdjustment", label: "Salary Adjustment" },
  { key: "correction", label: "Correction" },
  { key: "retirement", label: "Retirement" },
  { key: "mandatoryRetirement", label: "Mandatory Retirement Program" },
  { key: "earlyRetirement", label: "Early Retirement Program" },
  { key: "optionalRetirement", label: "Optional Retirement" },
];

export const movementTypesWithId: Record<string, { id: number; name: string }> = {
  regularization: { id: 1, name: "Regularization" },
  promotion: { id: 2, name: "Promotion" },
  salaryAdjustment: { id: 3, name: "Salary Adjustment" },
  termination: { id: 4, name: "Termination" },
  resignation: { id: 5, name: "Resignation" },
  endOfContract: { id: 6, name: "End of Contract" },
  retirement: { id: 7, name: "Retirement" },
  correction: { id: 8, name: "Correction" },
  transfer: { id: 10, name: "Transfer" },
  earlyRetirement: { id: 11, name: "Early Retirement Program" },
  optionalRetirement: { id: 13, name: "Optional Retirement" },
  mandatoryRetirement: { id: 12, name: "Mandatory Retirement Program" },
};
