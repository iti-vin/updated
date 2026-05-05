import "mantine-datatable/styles.layer.css";
import { Group, ModalProps, Pagination, Stack, Text } from "@mantine/core";
import "@mantine/dates/styles.css";
import "@mantine/core/styles.css";
import "@mantine/carousel/styles.css";
import { ScrollArea, Flex } from "@mantine/core";
import { Modal, Select, TextInput } from "@shared/components";
import { DataTable } from "mantine-datatable";
import { Button } from "@shared/components";
import { useGlobalStore } from "@shared/store";
import { IconCircleCaretDownFilled, IconSearch, IconSquarePlus, IconTrash } from "@tabler/icons-react";
import { useApprovalSetupStore } from "../../../store/store";
import { ModalNames, SelectionMode } from "@shared/assets/enums/Modal";
import ModalFooterButton from "@shared/ui/modals/footer";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
import EmployeeList from "@shared/modules/EmployeeList";
import { Employee } from "@shared/api/lookups/employee";
import { useState, useMemo, useEffect } from "react";
import { toTitleCase } from "@shared/utils/sharedUtils";
import BottomPopover from "@shared/ui/display/BottomPopover";
import BathEditModal from "../dialog/BatchEditApproverReviewer";
import { PAGE_SIZES, roleType } from "../../../assets/Values";
import { useNewApprovelSetupForm } from "@shared/hooks/useForm/ApprovalSetup";

type NewFormValues = ReturnType<typeof useNewApprovelSetupForm>;

interface NewApprovalSetupProps extends ModalProps {
  newForm: NewFormValues;
}

export default function NewApprovalSetup({ opened, onClose, newForm }: NewApprovalSetupProps) {
  const { setOpenDialog, setOpenConfirmation, setOpenBatchEditModal, selectedEmployees, setSelectedEmployees } =
    useApprovalSetupStore();
  const {
    employees,
    setEmployees,
    selectedRecords,
    setSelectedRecords,
    selectedApprovers,
    selectedReviewers,
    setSelectedApprovers,
    setSelectedReviewers,
  } = useEmployeeListStore();
  const { setOpenEmployeeList } = useGlobalStore();
  const [titleLookUp, setTitleLookUp] = useState<string | null>(null);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<number | null>(null); // For single select of approver/reviewer
  const [errorApprover, setErrorApprover] = useState(false);

  // Frontend pagination and search
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [searchField, setSearchField] = useState<"Code" | "Name">("Code");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEmployees = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return employees;

    return employees.filter((emp) => {
      if (searchField === "Code") return emp.code?.toLowerCase().includes(query);
      if (searchField === "Name") return emp.name?.toLowerCase().includes(query);
      return true;
    });
  }, [employees, searchQuery, searchField]);

  const paginatedEmployees = useMemo(() => {
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    return filteredEmployees.slice(start, end);
  }, [filteredEmployees, page, pageSize]);

  const employeesTable = paginatedEmployees.filter((emp) => emp.id !== 0 && emp.code && emp.name);
  const totalPages = Math.ceil(employees.length / pageSize);

  const titleNotNull = titleLookUp !== null;

  const selectedArray = titleLookUp === roleType.Reviewer ? selectedReviewers : selectedApprovers;
  const selectedArraySetter = titleLookUp === roleType.Reviewer ? setSelectedReviewers : setSelectedApprovers;

  const handleSubmit = () => {
    let hasError = false;

    employees.forEach((emp) => {
      if (!emp.approver) {
        hasError = true;
        setErrorApprover(true);
      }
    });

    if (hasError) {
      return;
    }

    setOpenDialog(ModalNames.Empty);
    setOpenConfirmation(ModalNames.RequestConfirmation);
  };

  const handleSelectAll = () => {
    setSelectedEmployees(employees);
  };
  const handleClose = () => {
    if (employees.length != 0) setOpenConfirmation(ModalNames.DiscardConfirmation);
    else setOpenDialog(ModalNames.Empty);
  };

  const onHandleSelectEmployee = (values: Employee[]) => {
    const selected = values[0];
    // Selecting Reviewer or Approver for specific Employee
    if (titleLookUp && selectedEmployeeId !== null) {
      const newEmployees = employees.map((emp) =>
        emp.id === selectedEmployeeId
          ? {
              ...emp,
              ...(titleLookUp === roleType.Reviewer
                ? { reviewer: { id: selected.id, name: selected.name } }
                : { approver: { id: selected.id, name: selected.name } }),
            }
          : emp
      );

      setEmployees(newEmployees);
      // To determine lenght for confirmation modal
      const exists = selectedArray.some((sched) => sched.id == selected.id);
      if (!exists) {
        selectedArraySetter([...selectedArray, selected]);
      }
    } else {
      // Multiple Add Employee

      setEmployees(values);
    }

    setOpenEmployeeList(false);
    setTitleLookUp(null);
    setSelectedEmployeeId(null);
  };

  const onHandleRemoveEmployee = (id: number) => {
    const filtered = employees.filter((emp) => emp.id !== id);
    const filteredSelected = selectedEmployees.filter((emp) => emp.id !== id);
    setEmployees(filtered);
    setSelectedRecords(filtered);
    setSelectedEmployees(filteredSelected);
  };

  const handleClearReviewer = (values: Employee) => {
    const newEmployees = employees.map((emp) =>
      emp.id === values.id
        ? {
            ...emp,
            reviewer: { id: 0, name: "" },
          }
        : emp
    );

    setEmployees(newEmployees);
  };

  const handleReviewerApproverSelect = (record: Employee, type: string) => {
    setTitleLookUp(type);
    setSelectedEmployeeId(record.id);
    const key = type.toLowerCase() as "reviewer" | "approver";
    setSelectedRecords([record[key] as Employee]);
    setOpenEmployeeList(true);
  };

  const handleBatchDelete = () => {
    const filtered = employees.filter((emp) => !selectedEmployees.some((sel) => sel.id === emp.id));
    setEmployees(filtered);
    setSelectedEmployees([]);
  };

  useEffect(() => {
    if (employees.length === 0) {
      setErrorApprover(false);
      setSelectedEmployees([]);
      selectedArraySetter([]);
    }
    const filterSelected = (values: Employee[], type: roleType) => {
      const key = type.toLowerCase() as "reviewer" | "approver";
      return values.filter((val) => employees.some((emp) => emp[key]?.id === val.id));
    };

    const reviewers = filterSelected(selectedReviewers, roleType.Reviewer);
    setSelectedReviewers(reviewers);

    const approvers = filterSelected(selectedApprovers, roleType.Approver);
    setSelectedApprovers(approvers);
  }, [employees]);

  return (
    <Modal
      header="New Approval Setup"
      opened={opened}
      onClose={() => {
        onClose();
        setEmployees([]);
        setErrorApprover(false);
        setSelectedEmployees([]);
      }}
      formProps={{ onSubmit: newForm.onSubmit(handleSubmit), id: "new-approval-setup" }}
      footer={
        <ModalFooterButton
          handleClose={handleClose}
          formId="new-approval-setup"
          labelSubmit="Save"
          disabled={employees.length <= 0}
        />
      }>
      <ScrollArea
        className="flex flex-col gap-5 mt-3 w-full text-[#6d6d6d] relative"
        h="65vh"
        styles={{ scrollbar: { display: "none" } }}>
        <Stack className="w-full border-solid border-0.5 border-[#6d6d6d] p-4 rounded-lg h-[62vh] gap-3">
          <Text
            style={{ color: "#6d6d6d" }}
            fz={{ base: 15, sm: 16, md: 17 }}
            className="font-bold text-center md:text-start"
            children="Approval Setup"
          />
          <Flex justify={"space-between"} align={"center"}>
            <Flex align="center" gap="sm" mb="sm">
              <Flex align="center" gap="xs" className="rounded-lg border px-2 h-[38px] max-w-[12rem]">
                <Text className="text-[#969696] text-sm min-w-fit">Search By:</Text>
                <Select
                  size="xs"
                  data={["Code", "Name"]}
                  value={searchField}
                  onChange={(val) => setSearchField(val as "Code" | "Name")}
                  rightSection={<IconCircleCaretDownFilled color="#6d6d6d" size={14} />}
                  classNames={{
                    input: "border-none text-sm font-medium shadow-none p-0 h-[38px]",
                  }}
                  variant="unstyled"
                  allowDeselect={false}
                />
              </Flex>

              <TextInput
                placeholder={`Search by ${searchField.toLowerCase()}...`}
                leftSection={<IconSearch size={16} />}
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                className="flex-1"
                classNames={{
                  input: "rounded-lg border font-medium text-sm h-[38px] flex items-center",
                }}
              />
            </Flex>

            <Button
              size="xs"
              variant="blue"
              leftSection={<IconSquarePlus size={18} />}
              children="Add Employee"
              className=""
              onClick={() => {
                setOpenEmployeeList(true);
                setTitleLookUp(null);
                setSelectedRecords(employees ?? []);
              }}
            />

            <EmployeeList
              onSelect={onHandleSelectEmployee}
              selectedRecords={selectedRecords}
              setSelectedRecords={setSelectedRecords!}
              selectionMode={titleNotNull ? SelectionMode.Single : SelectionMode.Multiple}
              title={titleLookUp ?? "Employee"}
              fromSetup={"Approval"}
            />
          </Flex>

          <DataTable<Employee>
            key={"id"}
            idAccessor={"id"}
            highlightOnHover={true}
            classNames={{
              header: "bg-[#EEEEEE] text-[#6d6d6d]",
              table: "border-[1px]",
              root: "border-[2px] rounded-md",
              pagination: "text-[#6d6d6d]",
            }}
            selectedRecords={selectedEmployees}
            onSelectedRecordsChange={(records) => {
              setSelectedEmployees!(records);
            }}
            columns={[
              {
                accessor: "id",
                title: "#",
              },
              {
                accessor: "code",
                title: "Employee Code",
              },
              {
                accessor: "name",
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
              {
                accessor: "reviewerName",
                title: "Reviewer Code-Name",
                render: (record) => (
                  <Flex
                    className="items-center gap-2"
                    onClick={() => handleReviewerApproverSelect(record, roleType.Reviewer)}>
                    <input
                      readOnly
                      value={toTitleCase(record.reviewer?.name || "")}
                      onKeyDown={(e) => {
                        if (e.key === "Backspace") {
                          e.preventDefault();
                          handleClearReviewer(record);
                        }
                      }}
                      className={`w-full h-[2rem] border border-white rounded  focus:outline-sky-500  `}
                    />
                  </Flex>
                ),
              },

              {
                accessor: "approverName",
                title: (
                  <>
                    Approver Code-Name <span className="text-red-500">*</span>
                  </>
                ),
                render: (record) => (
                  <Flex
                    className="items-center gap-2"
                    onClick={() => {
                      handleReviewerApproverSelect(record, roleType.Approver);
                    }}>
                    <input
                      readOnly
                      value={toTitleCase(record.approver?.name || "")}
                      className={`w-full h-[2rem] border rounded focus:outline-sky-500 ${
                        errorApprover && record.approver == undefined ? "border-red-500" : "border-white"
                      }`}
                    />
                  </Flex>
                ),
              },

              {
                accessor: "",
                title: "Action",
                textAlign: "center",
                render: ({ id }) => {
                  return (
                    <div className="items-center justify-center flex">
                      <IconTrash
                        color="#6d6d6d"
                        className="cursor-pointer"
                        size={18}
                        onClick={() => onHandleRemoveEmployee(id)}
                      />
                    </div>
                  );
                },
              },
            ]}
            records={employeesTable}
          />
          <Group justify="space-between" align="center" mt="md">
            <Flex>
              <Text size="sm" className="text-gray-500">
                Showing{" "}
                <select
                  className="w-[60px] h-[25px] text-xs border border-gray-300 rounded-md px-1"
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(Number(e.target.value));
                    setPage(1);
                  }}>
                  {PAGE_SIZES.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>{" "}
                data out of {employees.length} entries
              </Text>
            </Flex>

            <Pagination total={totalPages} value={page} onChange={setPage} size="sm" />
          </Group>
        </Stack>
      </ScrollArea>
      <BottomPopover
        visible={selectedEmployees.length !== 0}
        selectedCount={selectedEmployees.length}
        onClose={() => setSelectedEmployees([])}
        onDelete={handleBatchDelete}
        onSelectAll={handleSelectAll}
        onEdit={() => setOpenBatchEditModal(true)}
      />

      <BathEditModal count={selectedEmployees.length} />
    </Modal>
  );
}
