import { FilterProps } from "@shared/assets/types/Filter";
import { useTimedQuery } from "@shared/hooks/useTimeQuery";
import { EmployeeManagementServices } from "../services";
import { EmploymentRecordEmployeeListResponse } from "../models/response/employeeList";
import { EmploymentRecordResponse } from "../models/response/employmentRecord";
import { EMProfileByIdResponse } from "../models/response/emProfileById.types";
import { useAuthGlobalStore } from "@shared/store/auth";
import { UserGroup } from "@shared/utils/applicationFilterTab";
import { EMTeamsResponse } from "../models/response/teams.types";

export enum EMQueryName {
  EmploymentRecordById = "employment-record-by-id",
  EREmployeeList = "er-employee-list",
  ERProfileById = "employee-profile",
  EMTeams = "teams",
}

export const useEmploymentRecordEmployeeListQuery = ({ searchFilters, sortFilters }: FilterProps) => {
  const { jwt } = useAuthGlobalStore();

  return useTimedQuery<EmploymentRecordEmployeeListResponse>({
    queryKey: [EMQueryName.EREmployeeList, searchFilters, sortFilters],
    queryFn: async () => {
      const filters = { ...searchFilters, ...sortFilters };

      return EmployeeManagementServices.getAllEmployeeList(filters);
    },
    enabled: jwt?.UserGroupId === UserGroup.HROfficer,
  });
};

export const useEmploymentRecordByIdQuery = (id: number) => {
  return useTimedQuery<EmploymentRecordResponse>({
    queryKey: [EMQueryName.EmploymentRecordById, id],
    queryFn: async () => {
      return EmployeeManagementServices.getEmploymentRecordById(id);
    },
    enabled: !!id,
  });
};

export const useEMProfileByIdQuery = (id: number) => {
  return useTimedQuery<EMProfileByIdResponse>({
    queryKey: [EMQueryName.ERProfileById, id],
    queryFn: async () => {
      return EmployeeManagementServices.getEmployeeById(id);
    },
  });
};

export const useEMTeamListQuery = (
  page?: number,
  pageSize?: number,
  filterType?: string,
  search?: string,
  branchId?: number,
  divisionId?: number,
  departmentId?: number,
  sectionId?: number,
  positionGroupId?: number,
  designationId?: number
) => {
  const { jwt } = useAuthGlobalStore();

  return useTimedQuery<EMTeamsResponse>({
    queryKey: [
      EMQueryName.EMTeams,
      page,
      pageSize,
      filterType,
      search,
      branchId,
      divisionId,
      departmentId,
      sectionId,
      positionGroupId,
      designationId,
    ],
    queryFn: async () =>
      EmployeeManagementServices.getAllTeams(page!, pageSize, filterType, search, {
        branchId,
        divisionId,
        departmentId,
        sectionId,
        positionGroupId,
        designationId,
      }),
    enabled: jwt?.UserGroupId === UserGroup.HROfficer,
  });
};
