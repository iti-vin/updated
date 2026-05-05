import { useEmployeeTimeRecordStore } from "@/modules/timekeeping/EmployeeTimeRecord/store";
import { Flex, ModalProps, rem, ScrollArea, Stack } from "@mantine/core";
import { Employee } from "@shared/api/lookups/employee";
import { ModalNames } from "@shared/assets/enums/Modal";
import { Button, DatePickerInput, Modal, TextArea, TextInput, TimePickerInput } from "@shared/components";
import ErrorNotification from "@shared/components/error-toast";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { useNewEmployeeTimeRecordForm } from "@shared/hooks/useForm/ETR";
import EmployeeList from "@shared/modules/EmployeeList";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
import { useGlobalStore } from "@shared/store";
import { useSetTimer } from "@shared/utils/SetTimer";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { IconCalendar, IconDots } from "@tabler/icons-react";

type NewRequestFormValues = ReturnType<typeof useNewEmployeeTimeRecordForm>;

interface NewRequestProps extends ModalProps {
  newRequestForm: NewRequestFormValues;
}
export default function NewRequest({ newRequestForm, opened }: NewRequestProps) {
  const { setOpenDialog, setOpenConfirmation, setRequestData, setFormData, setError, error } =
    useEmployeeTimeRecordStore();

  const { setOpenEmployeeList } = useGlobalStore();

  const handleSubmit = (values: typeof newRequestForm.values) => {
    const formData = new FormData();

    setRequestData({
      ...values,
      DateFiled: values.DateFiled!,
      LogTime: values.LogTime,
    });

    appendFormData(formData, {
      ...values,
      DateFiled: values.DateFiled!,
      LogTime: values.LogTime,
      EmployeeName: employee.name,
    });
    setFormData(formData);

    setOpenConfirmation(ModalNames.RequestConfirmation);
    setOpenDialog(ModalNames.Empty);
  };

  const handleClose = () => {
    if (newRequestForm.isDirty()) {
      setOpenConfirmation(ModalNames.DiscardConfirmation);
    } else {
      setOpenDialog(ModalNames.Empty);
    }
  };

  const { employee, setEmployee, selectedRecords, setSelectedRecords } = useEmployeeListStore();

  const onHandleSelect = (values: Employee[]) => {
    setEmployee({ id: values[0].id, name: values[0].name });
    setOpenEmployeeList(false);
    newRequestForm.setValues({ ForEmployeeId: values[0].id });
  };

  useSetTimer(() => setError(""), opened);

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      header="New Record"
      formProps={{ onSubmit: newRequestForm.onSubmit(handleSubmit) }}
      footer={
        <Flex gap={16}>
          <Button variant="outlineBlue" onClick={handleClose}>
            CLOSE
          </Button>
          <Button type="submit" variant="gradient">
            SUBMIT
          </Button>
        </Flex>
      }>
      <ScrollArea h={650}>
        <Stack>
          <ErrorNotification errors={error} />
          <TextInput
            size="md"
            label="Employee Name"
            placeholder="Select Employee Name"
            required
            value={toTitleCase(employee.name)}
            rightSection={<IconDots onClick={() => setOpenEmployeeList(true)} />}
            className="border-none w-full"
            onClick={() => setOpenEmployeeList(true)}
            readOnly
            error={String(newRequestForm.errors.ForEmployeeId === undefined ? "" : newRequestForm.errors.ForEmployeeId)}
          />
          <EmployeeList
            onSelect={onHandleSelect}
            selectedRecords={selectedRecords}
            setSelectedRecords={setSelectedRecords!}
          />
          <Flex gap={12}>
            <DatePickerInput
              size="md"
              label="Date"
              required
              placeholder="MM/DD/YYYY"
              className="w-full"
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
              rightSection={<IconCalendar style={{ width: rem(18), height: rem(18) }} stroke={1.5} />}
              value={newRequestForm.values.DateFiled}
              setValue={(value) => newRequestForm.setFieldValue("DateFiled", value)}
              key={newRequestForm.key("DateFiled")}
              {...newRequestForm.getInputProps("DateFiled")}
            />
            <TimePickerInput
              size="md"
              label="Log Time"
              withAsterisk
              required
              className="w-full"
              value={newRequestForm.values.LogTime}
              setValue={(e) => {
                newRequestForm.setValues({ LogTime: e! });
              }}
              {...newRequestForm.getInputProps("LogTime")}
              key={newRequestForm.key("LogTime")}
            />
          </Flex>
          <TextArea
            label="Reason"
            placeholder="Briefly state the reason for filing new record "
            withAsterisk
            rows={3}
            radius="md"
            className="w-full"
            name="Reason"
            value={newRequestForm.getValues().Reason || ""}
            onChange={(event) => {
              newRequestForm.setFieldValue("Reason", event.target.value);
              newRequestForm.clearFieldError("Reason");
            }}
            error={newRequestForm.errors.Reason}
            classNames={{ input: "poppins" }}
            size={"md"}
            styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
          />
        </Stack>
      </ScrollArea>
    </Modal>
  );
}
