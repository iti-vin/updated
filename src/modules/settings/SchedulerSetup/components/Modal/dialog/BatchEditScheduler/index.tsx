import "mantine-datatable/styles.layer.css";
import { Container, Stack, Text } from "@mantine/core";
import { Button, Modal, TextInput } from "@shared/components";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
import { useSchedulerSetupStore } from "@/modules/settings/SchedulerSetup/store/store";
import { useMediaQuery } from "@mantine/hooks";
import EmployeeList from "@shared/modules/EmployeeList";
import { Employee } from "@shared/api/lookups/employee";
import { useGlobalStore } from "@shared/store";
import { useEffect, useState } from "react";
import { SelectionMode } from "@shared/assets/enums/Modal";
import { FieldType } from "@shared/components/input-fields/text-input";

interface IProps {
  count: number;
}

export default function index({ count }: IProps) {
  const { openBatchEditModal, setOpenBatchEditModal, selectedEmployees } = useSchedulerSetupStore();
  const small = useMediaQuery("(max-width: 40em)");
  const {
    employees,
    setEmployees,
    selectedRecords,
    employee,
    setSelectedRecords,
    setScheduler,
    scheduler,
    selectedSchedulers,
    setSelectedSchedulers,
  } = useEmployeeListStore();
  const { setOpenEmployeeList } = useGlobalStore();
  const [titleLookUp, setTitleLookUp] = useState<string | null>(null);
  const handleSubmit = () => {
    const newEmployees = employees.map((emp) =>
      selectedEmployees.some((sel) => sel.id === emp.id)
        ? {
            ...emp,
            scheduler: { id: scheduler.id, name: scheduler.name },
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

    setScheduler({ id: employee.id, name: employee.name });
    setOpenEmployeeList(false);

    const exist = selectedSchedulers.some((emp) => emp.id == employee.id);

    if (!exist) {
      setSelectedSchedulers([...selectedSchedulers, employee]);
    }

    setTitleLookUp(null);
  };

  const handleSchedulerSelect = () => {
    setTitleLookUp("Scheduler");
    setOpenEmployeeList(true);

    setScheduler({ id: employee.id, name: employee.name });
    setSelectedRecords([scheduler as Employee]);
  };

  useEffect(() => {
    setScheduler({ id: 0, name: "" });
  }, [openBatchEditModal]);

  return (
    <Modal
      header={`Batch Edit | ${count} items`}
      opened={openBatchEditModal}
      onClose={handleClose}
      size="xs"
      footer={
        <>
          <Button variant="outlineBlue" className="mx-4" onClick={handleClose}>
            Close
          </Button>
          <Button variant="gradient" onClick={handleSubmit} disabled={scheduler.id === 0}>
            Apply
          </Button>
        </>
      }>
      <Container className="flex flex-col  w-full text-[#6d6d6d] ">
        <Stack className="w-full  gap-1 ">
          <Text
            style={{ color: "#6d6d6d" }}
            fz={{ base: 15, sm: 16, md: 17 }}
            className="font-bold text-center md:text-start pt-5 pb-2"
            children={
              <>
                Scheduler <span className="text-red-500">*</span>
              </>
            }
          />

          <TextInput
            size={small ? "xs" : "md"}
            className="w-full"
            code="schedule"
            type={FieldType.LookUp}
            placeholder="Select scheduler"
            value={scheduler?.name}
            onClickLookUp={handleSchedulerSelect}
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
