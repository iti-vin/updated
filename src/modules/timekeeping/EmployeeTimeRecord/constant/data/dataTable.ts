import { DataTableColumn } from "mantine-datatable";
import { Items } from "../../models/response/employeeTimeRecord";

export const dataTable: DataTableColumn<Items>[] = [
  { accessor: "date", title: "Date" },
  { accessor: "employeeCode", title: "Employee Code" },
  { accessor: "emmployeeName", title: "Employee Name" },
  { accessor: "logTime", title: "Log Time" },
  { accessor: "logType", title: "Log Type" },
  { accessor: "dateCreated", title: " Date Created" },
  { accessor: "createdBy", title: "Created By" },
];
