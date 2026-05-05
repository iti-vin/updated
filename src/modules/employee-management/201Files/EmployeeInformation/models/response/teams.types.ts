import { LookUpResponse, LookUpResponseValues, Response, ResponseValues } from "@shared/assets/types/Global";

export interface EMTeamsResponse extends Response {
  items: EMTeamItems[];
}

export interface EMTeamItems extends LookUpResponse {
  companyId: number;
  branchId: number;
  departmentId: number;
}

const emTeamItems: EMTeamItems = {
  companyId: 0,
  branchId: 0,
  departmentId: 0,
  ...LookUpResponseValues,
};

export const emTeamsResponse: EMTeamsResponse = {
  items: [emTeamItems],
  ...ResponseValues,
};
