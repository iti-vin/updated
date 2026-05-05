import { Response } from "@shared/assets/types/Global";

export interface UserGroupResponse extends Response {
  items: {
    id: 0;
    guid: "string";
    companyId: 0;
    name: "string";
    description: "string";
    referenceGroup: {
      id: 0;
      name: "string";
    };
    created: {
      id: 0;
      date: "2026-01-27T07:27:16.124Z";
    };
    modified: {
      id: 0;
      date: "2026-01-27T07:27:16.124Z";
    };
    status: "string";
  }[];
}
