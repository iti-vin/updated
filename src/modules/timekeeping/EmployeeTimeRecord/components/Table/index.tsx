import { DataTable } from "@shared/components/table/data-table";
import { dataTable } from "../../constant/data/dataTable";
import { Items } from "../../models/response/employeeTimeRecord";

export default function CustomTable() {
  return <DataTable<Items> idAccessor="id" columns={dataTable} records={[]} />;
}
