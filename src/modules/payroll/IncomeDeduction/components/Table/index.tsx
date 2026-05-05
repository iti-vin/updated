import { DataTable } from "@shared/components/table/data-table";
import { Items } from "../../models/response/incomeDeduction";
import { dataTable } from "../../constant/data/dataTable";

export function Table() {
  return <DataTable<Items> idAccessor="id" columns={dataTable} records={[]} />;
}
