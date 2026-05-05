import { IconLayoutGrid, IconList, IconSquarePlus, IconUpload } from "@tabler/icons-react";
import { Center, Flex, ScrollArea, SimpleGrid } from "@mantine/core";
import { HeaderAction, Pagination, SegmentControlInput } from "@shared/components";
import { FullContainer } from "@shared/ui/container";
import { ElementType, useEffect, useState } from "react";
import { title, actionBtn, segmentControlData } from "@shared/assets/data/em-employee-information.json";
import { useEmploymentRecordEmployeeListQuery } from "./queries";
import { useFiles201Store } from "./store";
import { ContainerFilter, Modal, Table } from "./components";
import Loading from "@shared/ui/display/LoadingOverlay";
import { InfoCard } from "./ui";
import { ModalName } from "./constant";
import { EmployeeInfoProvider, useEmployeeProfileContext } from "./context";
import { convertNegativeToZero } from "@shared/utils/sharedUtils";

type ViewMode = (typeof segmentControlData)[keyof typeof segmentControlData];

export function EmployeeInfoContent() {
  const { onHandleChangePage, onHandlePageSize } = useEmployeeProfileContext();

  const { refresh, setStoredFilters, setStoredPage, setPage, ...store } = useFiles201Store();

  const [list, setList] = useState<ViewMode>(segmentControlData.grid);

  useEffect(() => {
    setPage(1);

    setStoredPage({ Page: 1, PageSize: 15 });
  }, [store.loading]);

  const formattedFilters: Record<string, any> = {
    ...store.storedPage,
    PageSize: store.storedPage.PageSize ?? 15,
  };

  const sortFilter = Object.fromEntries(Object.entries(formattedFilters).filter(([_, value]) => value !== null));

  const {
    data: employeesData,
    isPending,
    refetch,
    executionTime,
  } = useEmploymentRecordEmployeeListQuery({
    searchFilters: store.storedFilters,
    sortFilters: sortFilter,
  });

  const onRefresh = async () => {
    store.setLoading(true);
    await refetch();
    store.setLoading(false);
  };

  const renderSegmentIcon = (Icon: ElementType) => (
    <Center style={{ width: "100%", height: "100%" }}>
      <Icon size={24} color="var(--dark-gray)" />
    </Center>
  );

  const handleCardClick = (id: number) => {
    store.setDialog("");
    store.setSelectedEmployeeId(id);
    store.setViewRecord(true);
  };
  return (
    <FullContainer title={title}>
      <HeaderAction
        label={title}
        leftLabelBtn={actionBtn.batchUpload}
        rightLabelBtn={actionBtn.createNew}
        leftIcon={<IconUpload />}
        rightIcon={<IconSquarePlus />}
        leftOnClick={() => {}}
        rightOnClick={() => {
          store.setViewRecord(false);
          store.setDialog(ModalName.NewEmployee);
        }}
      />
      <Flex className="filter-container-height flex-row-gap">
        <ContainerFilter refreshClick={onRefresh} />
        <SegmentControlInput
          value={list}
          onChange={(value) => {
            setList(value as ViewMode);
          }}
          data={[
            {
              value: segmentControlData.grid,
              label: renderSegmentIcon(IconLayoutGrid),
            },
            {
              value: segmentControlData.list,
              label: renderSegmentIcon(IconList),
            },
          ]}
        />
      </Flex>
      {list === segmentControlData.list ? (
        <Table isLoading={isPending} records={employeesData?.items ?? []} />
      ) : (
        <ScrollArea className="flex-1 h-full" style={{ minHeight: 0 }}>
          {isPending || store.loading ? (
            <Loading visible />
          ) : (
            <SimpleGrid className="sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              {employeesData?.items.map((item, index) => (
                <InfoCard
                  key={index}
                  recordStatus={item.isComplete}
                  image={item.photo}
                  name={item.name}
                  designation={item.company.designation.name}
                  employeeStatus={item.employmentStatus.name}
                  employeeCode={item.code!}
                  accessNo={item.accessNo}
                  position={item.company.position.name}
                  department={item.company.department.name}
                  dateStarted={item.dateHired}
                  dateRegularization={item.dateRegularization}
                  dateCreated={item.created.dateCreated}
                  onClick={() => handleCardClick(item.id)}
                />
              ))}
            </SimpleGrid>
          )}
        </ScrollArea>
      )}

      {employeesData && (
        <Pagination
          recordsLength={employeesData?.total}
          pageSize={employeesData.items.length ?? 0}
          time={executionTime}
          currentPage={employeesData.page}
          pageCount={Math.ceil(employeesData.total / employeesData.pageSize)}
          startNumber={convertNegativeToZero(
            employeesData.items.length >= 1 ? (employeesData.page! - 1) * employeesData.pageSize! + 1 : 0
          )}
          lastNumber={Math.min(employeesData.page * employeesData.pageSize, employeesData.total)}
          onHandleChangePage={onHandleChangePage}
          onHandlePageSize={onHandlePageSize}
          page={store.page}
        />
      )}
      <Modal />
    </FullContainer>
  );
}

export default function EmployeeInfo() {
  return (
    <EmployeeInfoProvider>
      <EmployeeInfoContent />
    </EmployeeInfoProvider>
  );
}
