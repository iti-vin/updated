export interface UserGroupResponses {
  items: UserGroupItems[];
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface ModuleItem {
  id: number;
  moduleName: string;
  groupId: number;
  canCreate?: boolean;
  canEdit?: boolean;
  canCancel?: boolean;
  canPrint?: boolean;
  canBehalf?: boolean;
  access?: string[];
}

export interface ModuleList {
  id: number;
  groupName: string;
  modules: ModuleItem[];
}
export interface Users {
  id: number;
  userName: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  description?: string;
}

export interface UserGroupItems {
  id: number;
  userGroupName: string;
  users: Users[];
  moduleList: ModuleList[];
  description: string;
  userCount: number;
  referenceGroup: string;
  dateCreated: string;
  lastModified: string;
  createdBy: string;
  status: string;
}
