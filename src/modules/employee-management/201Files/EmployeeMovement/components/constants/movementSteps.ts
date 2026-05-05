/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

export const movementSteps: Record<string, string[]> = {
  // Single Movement
  regularization: [
    "",
    "Select employees for Regularization",
    "Set reference date of Regularization",
    "Review regularization information",
  ],
  promotion: ["", "Select employees for Promotion", "Set promotion information", "Review promotion information"],
  transfer: [
    "",
    "Select employees to Transfer",
    "Set Reference Date & Finalize Employees",
    "Review transfer information",
  ],
  salaryAdjustment: [
    "",
    "Select employees for Salary Adjustment",
    "Set salary adjustment information",
    "Review salary adjustment information",
  ],
  resignation: [
    "",
    "Select employees for Resignation",
    "Set reference date of resignation",
    "Review resignation information",
  ],
  termination: [
    "",
    "Select employees for Termination",
    "Set reference date of termination",
    "Review termination information",
  ],
  endOfContract: [
    "",
    "Select employee for end of contract",
    "Set reference date of end of contract",
    "Review details of end of contract",
    "Review details of end of contract",
  ],
  correction: [
    "",
    "Select one or multiple employees",
    "Select employee correction type",
    "",
    // correction 4th step
    // "Set correction types information"
    // "Set new employment status and provide reason"
    "Review correction types information",
  ],
  retirement: [
    "",
    "Select employees for retirement",
    "Set reference date of retirement",
    "Review retirement information",
  ],
  earlyRetirement: [
    "",
    "Select employees for early retirement program",
    "Set reference date of early retirement program",
    "Review early retirement program information",
  ],
  optionalRetirement: [
    "",
    "Select employees for Optional Retirement",
    "Set reference date of Optional Retirement",
    "Review Optional Retirement information",
  ],
  mandatoryRetirement: [
    "",
    "Select employees for mandatory retirement program",
    "Set reference date of mandatory retirement program",
    "Review mandatory retirement program information",
  ],

  // Double Movement
  "promotion+regularization": [
    "",
    "Select employee for regularization and promotion",
    "Set reference date of regularization",
    "Set promotion information",
    "Review regularization and promotion information",
  ],
  "regularization+transfer": [
    "",
    "Select employee for regularization and transfer",
    "Set reference date of regularization",
    "Set transfer information and reference date",
    "Review regularization and transfer information",
  ],
  "regularization+salaryAdjustment": [
    "",
    "Select employee for regularization and salary adjustment",
    "Set reference date of regularization",
    "Set reference date and salary adjustment",
    "Review regularization and salary adjusment information",
  ],
  "promotion+transfer": [
    "",
    "Select employee for promotion and transfer",
    "Set promotion information",
    "Set transfer information and reference date",
    "Review salary adjusment and transfer information",
  ],
  "salaryAdjustment+transfer": [
    "",
    "Select employee for salary adjusment and transfer",
    "Set reference date and salary adjusment",
    "Set transfer information and reference date",
    "Review salary adjusment and transfer information",
  ],

  // Triple Movement
  "promotion+regularization+transfer": [
    "",
    "Select employees for regularization, promotion and transfer",
    "Set reference date of regularization",
    "Set reference date and promotion information",
    "Set transfer information and effective date",
    "Review regularization, promotion, and transfer information",
  ],
  "regularization+salaryAdjustment+transfer": [
    "",
    "Select employees for regularization, transfer and salary adjustment",
    "Set reference date for regularization",
    "Set new salary amount and effective date",
    "Set transfer information and effective date",
    "Review regularization, salary adjusment, and transfer information",
  ],
};
