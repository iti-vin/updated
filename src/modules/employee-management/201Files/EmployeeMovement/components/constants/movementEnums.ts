export const MOVEMENTS = {
  // SINGLE MOVEMENT
  REGULARIZATION: "regularization",
  PROMOTION: "promotion",
  TRANSFER: "transfer",
  SALARYADJUSMENT: "salaryAdjustment",
  RESIGNATION: "resignation",
  TERMINATION: "termination",
  ENDOFCONTRACT: "endOfContract",
  CORRECTION: "correction",
  RETIREMENT: "retirement",
  OPTIONALRETIRE: "optionalRetirement",
  MANDATORYRETIRE: "mandatoryRetirement",
  EARLYRETIRE: "earlyRetirement",
  // DOUBLE MOVEMENT
  PROMOREGULARIZE: "promotionregularization",
  REGULARIZETRANSFER: "regularizationtransfer",
  REGULARIZESALARY: "regularizationsalaryAdjustment",
  PROMOTRANSFER: "promotiontransfer",
  SALARYTRANSFER: "salaryAdjustmenttransfer",
  // TRIPLE MOVEMENT
  PROMOTIONREGULARIZETRANSFER: "promotionregularizationtransfer",
  REGULARIZESALARYTRANSFER: "regularizationsalaryAdjustmenttransfer",
};

// ALL MOVEMENTS HAS THESE STEPS
export const GLOBAL_MOVEMENT_STEPS = {
  FIRST_STEP: 1,
  SECOND_STEP: 2,
  THIRD_STEP: 3,
  FOURTH_STEP: 4,
};

export const DOUBLE_MOVEMENT_STEPS = {
  THIRD_STEP: 3,
  FOURTH_STEP: 4,
  FIFTH_STEP: 5,
};

export const TRIPLE_MOVEMENT_STEPS = {
  THIRD_STEP: 3,
  FOURTH_STEP: 4,
  FIFTH_STEP: 5,
  SIXTH_STEP: 6,
};
