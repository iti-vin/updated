import { Checkbox, Flex, Group, Pagination, Stack, Tabs, Text } from "@mantine/core";
import { Panel } from "@shared/assets/types/Global";
import { ModalProps } from "@shared/assets/types/Modal";
import { ModalNames } from "@shared/assets/enums/Modal";
// import { useLVViewDetailsById } from "../../../hooks/useFilings";
import { Modal, Select, TextArea, TextInput } from "@shared/components";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { usePayrollParameterStore } from "../../../store/store";

import { Button } from "@shared/components";
import { DataTable } from "mantine-datatable";
import { IconChevronDown, IconSearch } from "@tabler/icons-react";

interface ViewDetailsProps extends ModalProps {
  panel?: Panel;

  //   onHandleSingleEndorse?: () => void;
  //   onHandleSingleApprove?: () => void;
}

export default function ViewDetails({ opened, onClose }: ViewDetailsProps) {
  const { setOpenDialog, viewItems } = usePayrollParameterStore();

  //   const { data: viewDetailsItem, isFetching, refetch } = useLVViewDetailsById(viewItems.filing.id, panel!);

  const onHandleEditRequest = () => setOpenDialog(ModalNames.Edit);

  //   useEffect(() => {
  //     if (viewDetailsItem) {
  //       setSingleItem(viewDetailsItem);
  //     }
  //   }, [isFetching]);

  const onHandleClose = () => {
    // queryClient.invalidateQueries({ queryKey: ["leave", "details"] });
    onClose();
  };

  return (
    <Modal
      header={`Payroll Parameter: ${viewItems.name}`}
      size="lg"
      opened={opened}
      onClose={onHandleClose}
      //   isLoading={isFetching}
      //   onLoading={refetch}
      footer={
        <>
          <Flex gap={16}>
            <Button onClick={onHandleEditRequest} variant="gradient">
              Edit Record
            </Button>
          </Flex>
        </>
      }>
      <Stack className="flex flex-col gap-0 w-full h-full p-0" style={{ color: "#6D6D6D" }}>
        <Tabs variant="pills" defaultValue="overview" className="h-full">
          <Tabs.List className="items-center h-[5%] sticky top-0 z-10 bg-white mb-3">
            <Tabs.Tab value="overview" className="btn-view" children="Overview" />
            <Tabs.Tab value="payroll-list" className="btn-view" children="Payroll Item List" />
          </Tabs.List>
          <Tabs.Panel value="overview" className="h-full">
            <div className="flex flex-col md:flex-row gap-6 h-full">
              <div className="w-full md:w-1/2 flex flex-col gap-2 border-solid border-0.5 border-[#6d6d6d] p-4 rounded-lg h-full items-start justify-between">
                <Text
                  style={{ color: "#6d6d6d" }}
                  fz={{ base: 15, sm: 16, md: 17 }}
                  className="font-bold text-center md:text-start">
                  General Information
                </Text>

                <Stack className="flex flex-col gap-2 w-full h-full">
                  <div>
                    <TextInput
                      label="Payroll Parameter Code"
                      size="lg"
                      radius="md"
                      placeholder="Payroll parameter code"
                      className="w-full"
                      value={viewItems.code}
                      disabled
                    />
                  </div>

                  <div>
                    <TextInput
                      label="Payroll Parameter Name"
                      size="lg"
                      radius="md"
                      placeholder="Payroll parameter name"
                      className="w-full"
                      value={viewItems.name}
                      disabled
                    />
                  </div>

                  <div>
                    <TextArea code="reason" size={"sm"} id="reason" label="Reason" rows={5} disabled />
                  </div>
                </Stack>
              </div>

              <div className="w-full md:w-1/2 flex flex-col gap-2 border-solid border-0.5 border-[#6d6d6d] p-4 rounded-lg h-full items-start justify-between">
                <Text
                  style={{ color: "#6d6d6d" }}
                  fz={{ base: 15, sm: 16, md: 17 }}
                  className="font-bold text-center md:text-start">
                  Detailed Information
                </Text>

                <Stack className="flex flex-col gap-2 w-full h-full">
                  <div>
                    <TextInput
                      size="lg"
                      label="Status"
                      styles={{
                        input: {
                          backgroundColor: viewItems.status == "Active" ? "#1E8449" : "gray",
                          color: "white",
                        },
                      }}
                      value={viewItems.status}
                      readOnly
                    />
                  </div>
                  <div>
                    <TextInput
                      label="Date Created"
                      size="lg"
                      radius="md"
                      placeholder="Period Code"
                      className="w-full"
                      value={DateTimeUtils.getIsoDateWord(viewItems.dateCreated)}
                      disabled
                    />
                  </div>
                  <div>
                    <TextInput
                      label="Created By"
                      size="lg"
                      radius="md"
                      placeholder="Period Code"
                      className="w-full"
                      value={viewItems.createdBy}
                      disabled
                    />
                  </div>
                </Stack>
              </div>
            </div>
          </Tabs.Panel>
          <Tabs.Panel value="payroll-list" className="h-[95%]">
            <Stack className="w-full border-solid border-0.5 border-[#6d6d6d] p-4 rounded-lg h-full gap-3">
              <Text
                style={{ color: "#6d6d6d" }}
                fz={{ base: 15, sm: 16, md: 17 }}
                className="font-bold text-center md:text-start"
                children="Payroll Item List"
              />
              <Flex justify="space-between" align="center">
                <Flex direction={{ base: "column", sm: "row" }} align="center" gap={10} className="h-14">
                  <Stack
                    className="border-[#A8A8A8] flex flex-row items-center justify-between pl-4"
                    style={{ border: "1px solid #A8A8A8", borderRadius: 10 }}>
                    <Text size="sm" className="w-2/5" fw={200} c={"#6d6d6d"}>
                      Search By:
                    </Text>
                    <Select
                      variant="outline"
                      size="md"
                      radius={8}
                      // value={filterType}
                      // onChange={(val) => setFilterType(val!)}
                      data={["Code", "Name"]}
                      rightSection={<IconChevronDown color="#6d6d6d" size={18} />}
                      className="w-full"
                    />
                  </Stack>
                  <TextInput
                    size="md"
                    placeholder="Search"
                    // value={searchValue}
                    // onChange={(e) => setSearchValue(e.currentTarget.value)}
                    radius={8}
                    className="w-1/2"
                    leftSection={<IconSearch color="#6d6d6d" size={18} stroke={2} />}
                    styles={{ input: { border: "1px solid #A8A8A8", fontWeight: 500, fontFamily: "Poppins" } }}
                  />
                </Flex>
              </Flex>

              <DataTable
                key={"id"}
                idAccessor={"id"}
                highlightOnHover={true}
                classNames={{
                  header: "bg-[#EEEEEE] text-[#6d6d6d]",
                  table: "border-[1px]",
                  root: "border-[2px] rounded-md",
                  pagination: "text-[#6d6d6d]",
                }}
                columns={[
                  {
                    accessor: "name",
                    title: "Payroll Item Name",
                  },
                  {
                    accessor: "rate",
                    title: "Rate",
                  },
                  {
                    accessor: "amount",
                    title: "Amount",
                  },
                  {
                    accessor: "period1",
                    title: "P1",
                    render: (row) => <Checkbox checked={row.period1} disabled />,
                  },
                  {
                    accessor: "period2",
                    title: "P2",
                    render: (row) => <Checkbox checked={row.period2} disabled />,
                  },
                ]}
                records={viewItems.payrollItemList}
              />
              <Group justify={"space-between"} align="center">
                <Flex>
                  <Text size="sm" className="text-gray-500">
                    Showing{" "}
                    <select
                      className="w-[50px] h-[25px] text-xs border border-gray-300 rounded-md px-1"
                      value={10}
                      onChange={(e) => console.log(e)}>
                      <option value="10">10</option>
                      <option value="20">50</option>
                      <option value={100}>All</option>
                    </select>{" "}
                    data out of 10 entries found in 1.00 seconds
                  </Text>
                </Flex>
                <Pagination onChange={() => {}} total={10} size="sm" value={1} />
              </Group>
            </Stack>
          </Tabs.Panel>
        </Tabs>
      </Stack>
    </Modal>
  );
}
