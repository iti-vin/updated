import { OffsetItems, OffsetResponse } from "@/modules/menu/Offset/models/response";
import { Text } from "@mantine/core";
import { Modal } from "@shared/components";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { DataTable } from "@shared/components";
import Pagination from "@shared/modules/maintenance/components/LookUpPagination";
import { convertNegativeToZero } from "@shared/utils/sharedUtils";
import { useCTOStore } from "@/modules/menu/CompensatoryTimeOff/store";

interface IViewCredits {
  opened: boolean;
  onClose: () => void;
  data: OffsetResponse;
  isFetching: boolean;
  executionTime: string;
}
const index = ({ opened, onClose, data, isFetching, executionTime }: IViewCredits) => {
  const { setLookUpPage, setLookUpPageSize } = useCTOStore();

  const handlePageSizeChange = (value: number) => {
    setLookUpPageSize(value);
    setLookUpPage(1);
  };

  const handlePageChange = (value: number) => {
    setLookUpPage(value);
  };

  return (
    <Modal size="lookup" opened={opened} onClose={onClose} header="Offset Credits">
      <DataTable<OffsetItems>
        key="date"
        idAccessor="date"
        records={data && data.items}
        columns={[
          { accessor: "filing.documentNo", title: "Document No." },
          {
            accessor: "dateFiled",
            title: "Offset Date",
            render: (row) => {
              return DateTimeUtils.dateDefaultToHalfMonthWord(row.filing.requested.dateFrom);
            },
          },
          {
            accessor: "filing.dateExpiry",
            title: "Expiry",
            render: (row) => DateTimeUtils.getIsoDateWord(row.filing.dateExpiry!),
          },
          { accessor: "filing.usedCredits", title: "Used" },
          { accessor: "filing.currentCredits", title: "Current" },
          { accessor: "filing.totalCredits", title: "Total" },
        ]}
        striped
        fetching={isFetching}
        withTableBorder
        highlightOnHover
        className="select-none"
        noRecordsText="No Data Found"
        styles={{
          header: { color: "rgba(109, 109, 109, 0.6)", fontWeight: 500 },
          root: { color: "rgba(0, 0, 0, 0.6)" },
        }}
      />
      <Text className="text-[#969696] text-sm py-2">
        Note: The offset credit that will be expired soon will be prioritized for use in the application
      </Text>
      {data && (
        <Pagination
          recordsLength={data?.total}
          pageSize={data.items.length ?? 0}
          time={executionTime}
          currentPage={data.page}
          pageCount={Math.ceil(data.total / data.pageSize)}
          startNumber={convertNegativeToZero(data.items.length >= 1 ? (data.page! - 1) * data.pageSize! + 1 : 0)}
          lastNumber={Math.min(data.page * data.pageSize, data.total)}
          onPageSizeChange={handlePageSizeChange}
          onPageNumberChange={handlePageChange}
        />
      )}
    </Modal>
  );
};

export default index;
