/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred
 */
export interface BatchResponse {
  filings: [BatchFilings];
  validator: BatchValidators;
}
export interface BatchFilings {
  id: number;
  companyId: number;
  employeeId: number;
  documentNo: string;
  statusCode: number;
  errors: [BatchError];
}

export interface BatchValidators {
  id: number;
  code: string;
  name: string;
  companyId: number;
  branchId: number;
  departmentId: number;
}

export interface BatchError {
  code: string;
  errorType: number;
  message: string;
}
