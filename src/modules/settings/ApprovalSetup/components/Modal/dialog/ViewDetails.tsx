import { Flex, Group, Pagination, Stack, Text } from "@mantine/core";
import { Panel } from "@shared/assets/types/Global";
import { ModalProps } from "@shared/assets/types/Modal";
// import { useLVViewDetailsById } from "../../../hooks/useFilings";
import { Modal, Select, TextInput } from "@shared/components";
import { useApprovalSetupStore } from "../../../store/store";
import { DataTable } from "mantine-datatable";
import { IconCircleCaretDown, IconSearch } from "@tabler/icons-react";

interface ViewDetailsProps extends ModalProps {
  panel?: Panel;

  //   onHandleSingleEndorse?: () => void;
  //   onHandleSingleApprove?: () => void;
}

export default function ViewDetails({ opened, onClose }: ViewDetailsProps) {
  const { viewItems } = useApprovalSetupStore();

  //   const { data: viewDetailsItem, isFetching, refetch } = useLVViewDetailsById(viewItems.filing.id, panel!);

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
      header={`Approval Details: ${viewItems.roleType} - ${viewItems.employeeName}`}
      size="lg"
      opened={opened}
      onClose={onHandleClose}
      //   isLoading={isFetching}
      //   onLoading={refetch}
    >
      <Stack className="w-full border-solid border-0.5 border-[#6d6d6d] p-4 rounded-lg h-full gap-3">
        <Text
          style={{ color: "#6d6d6d" }}
          fz={{ base: 15, sm: 16, md: 17 }}
          className="font-bold text-center md:text-start"
          children="Approval Setup"
        />
        <Flex justify={"space-between"} align={"center"}>
          <Flex align="center" gap="sm">
            <Flex align="center" gap="xs" className="rounded-lg border px-2 h-[38px] max-w-[12rem]">
              <Text className="text-[#969696] text-sm min-w-fit">Search By:</Text>
              <Select
                size="xs"
                data={["Code", "Name"]}
                rightSection={<IconCircleCaretDown color="#6d6d6d" size={14} />}
                classNames={{
                  input: "border-none text-sm font-medium shadow-none p-0 h-[38px]",
                }}
                variant="unstyled"
                allowDeselect={false}
              />
            </Flex>

            <TextInput
              placeholder="Search..."
              leftSection={<IconSearch size={16} />}
              className="flex-1"
              classNames={{
                input: "rounded-lg border font-medium text-sm h-[38px] flex items-center",
              }}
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
              accessor: "id",
              title: "#",
            },
            {
              accessor: "employeeCode",
              title: "Employee Code",
            },
            {
              accessor: "employeeName",
              title: "Employee Name",
            },
            {
              accessor: "department",
              title: "Department",
            },
            {
              accessor: "designation",
              title: "Designation",
            },

            ...(viewItems.roleType === "Approver"
              ? [{ accessor: "reviewerName", title: "Reviewer Code-Name" }]
              : [
                  {
                    accessor: "approverName",
                    title: "Approver Code-Name",
                  },
                ]),
          ]}
          records={viewItems.employeeList}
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
    </Modal>
  );
}
