export const COS_QUERY_KEYS = {
  REQUEST: "request_cos",
  REVIEWAL: "reviewal_cos",
  APPROVAL: "approval_cos",
  REQUEST_ON_BEHALF: "request_cos_onbehalf",
  EMPLOYEE_LOOKUP: "employeeLookup",
  EMPLOYEE_COLUMN: "employeeColumns",
  EMPLOYEE_LIST: "cos-employeeList",
  BADGE_APPROVAL: "cos_approval_filed",
  BADGE_REVIEWAL: "cos_reviewal_filed",
} as const;

export enum FileName {
  Edit = "edit-request-cos",
  OnBehalf = "onbehalf-request-cos",
  New = "new-request-cos",
}
