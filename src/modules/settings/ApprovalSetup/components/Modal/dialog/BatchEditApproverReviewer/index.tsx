import "mantine-datatable/styles.layer.css";
import { Container, Stack, Text } from "@mantine/core";
import { Button, Modal, TextInput } from "@shared/components";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
import { useApprovalSetupStore } from "@/modules/settings/ApprovalSetup/store/store";
import { IconDots } from "@tabler/icons-react";
import { useMediaQuery } from "@mantine/hooks";
import EmployeeList from "@shared/modules/EmployeeList";
import { Employee } from "@shared/api/lookups/employee";
import { useGlobalStore } from "@shared/store";
import { useEffect, useState } from "react";
import { SelectionMode } from "@shared/assets/enums/Modal";
import { roleType } from "@/modules/settings/ApprovalSetup/assets/Values";
import { FieldType } from "@shared/components/input-fields/text-input";

interface IProps {
  count: number;
}

export default function index({ count }: IProps) {
  const { openBatchEditModal, setOpenBatchEditModal, selectedEmployees } = useApprovalSetupStore();
  const small = useMediaQuery("(max-width: 40em)");
  const {
    employees,
    setEmployees,
    selectedRecords,
    employee,
    setSelectedRecords,
    setReviewer,
    setApprover,
    approver,
    reviewer,
    selectedApprovers,
    selectedReviewers,
    setSelectedReviewers,
    setSelectedApprovers,
  } = useEmployeeListStore();
  const { setOpenEmployeeList } = useGlobalStore();
  const [titleLookUp, setTitleLookUp] = useState<string | null>(null);

  const selectedArray = titleLookUp === roleType.Reviewer ? selectedReviewers : selectedApprovers;
  const selectedArraySetter = titleLookUp === roleType.Reviewer ? setSelectedReviewers : setSelectedApprovers;

  const handleSubmit = () => {
    const newEmployees = employees.map((emp) =>
      selectedEmployees.some((sel) => sel.id === emp.id)
        ? {
            ...emp,
            reviewer: { id: reviewer.id, name: reviewer.name },
            approver: { id: approver.id, name: approver.name },
          }
        : emp
    );

    setEmployees(newEmployees);
    setOpenEmployeeList(false);
    setTitleLookUp(null);
    setOpenBatchEditModal(false);
  };

  const handleClose = () => {
    setOpenBatchEditModal(false);
  };

  const onHandleSelectEmployee = (values: Employee[]) => {
    const employee = values[0];

    const setter = titleLookUp == roleType.Reviewer ? setReviewer : setApprover;

    setter({ id: employee.id, name: employee.name });

    const exists = selectedArray.some((sched) => sched.id == employee.id);
    if (!exists) {
      selectedArraySetter([...selectedArray, employee]);
    }

    setOpenEmployeeList(false);
    setTitleLookUp(null);
  };

  const handleReviewerApproverSelect = (type: string) => {
    setTitleLookUp(type);
    setOpenEmployeeList(true);

    const key = type == roleType.Reviewer ? reviewer : approver;
    const setter = type == roleType.Reviewer ? setReviewer : setApprover;

    setter({ id: employee.id, name: employee.name });
    setSelectedRecords([key as Employee]);
  };

  useEffect(() => {
    setApprover({ id: 0, name: "" });
    setReviewer({ id: 0, name: "" });
  }, [openBatchEditModal]);

  useEffect(() => {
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
      header={`Batch Edit | ${count} items`}
      opened={openBatchEditModal}
      onClose={handleClose}
      size="sm"
      footer={
        <>
          <Button variant="outlineBlue" className="mx-4" onClick={handleClose}>
            Close
          </Button>
          <Button variant="gradient" onClick={handleSubmit} disabled={approver.id === 0}>
            Apply
          </Button>
        </>
      }>
      <Container className="flex flex-col  w-full text-[#6d6d6d] ">
        <Stack className="w-full  gap-1 ">
          <Text
            style={{ color: "#6d6d6d" }}
            fz={{ base: 15, sm: 16, md: 17 }}
            className="font-bold text-center md:text-start pb-2"
            children="Reviewer"
          />

          <TextInput
            size={small ? "xs" : "md"}
            className="w-full"
            code="schedule"
            placeholder="Select reviewer"
            value={reviewer?.name}
            type={FieldType.LookUp}
            onClickLookUp={() => handleReviewerApproverSelect(roleType.Reviewer)}
            readOnly
          />

          <Text
            style={{ color: "#6d6d6d" }}
            fz={{ base: 15, sm: 16, md: 17 }}
            className="font-bold text-center md:text-start pt-5 pb-2"
            children={
              <>
                Approver <span className="text-red-500">*</span>
              </>
            }
          />

          <TextInput
            size={small ? "xs" : "md"}
            className="w-full"
            code="schedule"
            placeholder="Select approver"
            value={approver?.name}
            type={FieldType.LookUp}
            rightSection={<IconDots onClick={() => handleReviewerApproverSelect(roleType.Approver)} />}
            onClickLookUp={() => handleReviewerApproverSelect(roleType.Approver)}
            readOnly
          />

          <EmployeeList
            onSelect={onHandleSelectEmployee}
            selectedRecords={selectedRecords}
            selectionMode={SelectionMode.Single}
            setSelectedRecords={setSelectedRecords!}
            title={titleLookUp ?? "Employee"}
            hideSelected={true}
          />
        </Stack>
      </Container>
    </Modal>
  );
}
