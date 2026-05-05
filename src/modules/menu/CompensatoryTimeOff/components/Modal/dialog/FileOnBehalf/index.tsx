import { useCTOStore } from "@/modules/menu/CompensatoryTimeOff/store";
import { Flex, Group, ModalProps, ScrollArea, Stack, Text } from "@mantine/core";
import { useLeaveLedgers, useLeaveOptions } from "@shared/api/lookups";
import { LeaveOption } from "@shared/api/lookups/leave";
import { DateRangePickerInput, FileAttachment, Modal, Select, TextArea, TextInput } from "@shared/components";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { IconCalendarClock, IconCaretDownFilled, IconDots } from "@tabler/icons-react";
import { useGlobalStore } from "@shared/store";
import { useFilingOnBehalfForm } from "@shared/hooks/useForm/CTO";
import { useState } from "react";
import EmployeeList from "@shared/modules/EmployeeList";
import { Employee } from "@shared/api/lookups/employee";
import ModalFooterButton from "@shared/ui/modals/footer";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";

type FilingOnBehalForm = ReturnType<typeof useFilingOnBehalfForm>;

interface FileOnBehalfI extends ModalProps {
  fileOnBehalfForm: FilingOnBehalForm;
}

export default function FileOnBehalf({ opened, fileOnBehalfForm }: FileOnBehalfI) {
  const { setOpenConfirmation, setOpenDialog, setRequestData, requestData, setFormData } = useCTOStore();
  const { twoDate, setTwoDate, setOpenEmployeeList } = useGlobalStore();
  const [files, setFiles] = useState<File[]>([]);
  const { data: leaveOptions } = useLeaveOptions();
  const { data: leaveLedgers } = useLeaveLedgers(5, 2025);

  const handleCreate = (values: typeof fileOnBehalfForm.values) => {
    const formData = new FormData();
    Object.entries({
      ...values,
      DateFiled: {
        DateFrom: DateTimeUtils.isoToDateDash(values.DateFiled.DateFrom!),
        DateTo: DateTimeUtils.isoToDateDash(values.DateFiled.DateTo!),
      },
    }).forEach(([key, val]) => formData.append(key, val as string));
    files.forEach((file) => formData.append("Attachment", file));
    setFormData(formData);
    setRequestData({
      ...values,
      DateFiled: {
        DateFrom: DateTimeUtils.isoToDateDash(values.DateFiled.DateFrom!),
        DateTo: DateTimeUtils.isoToDateDash(values.DateFiled.DateTo!),
      },
    });
    setOpenConfirmation("SummaryOnBehalf");
    setOpenDialog("");
  };

  const handleClose = () => {
    if (fileOnBehalfForm.isDirty()) setOpenConfirmation("DiscardRequest");
    else setOpenDialog("");
  };

  const { employee, setEmployee, selectedRecords, setSelectedRecords } = useEmployeeListStore();
  const onHandleSelect = (values: Employee[]) => {
    setEmployee({ id: values[0].id, name: values[0].name });
    setOpenEmployeeList(false);
    fileOnBehalfForm.setValues({ ForEmployeeId: values[0].id });
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      header="File On Behalf"
      formProps={{ id: "onbehalf-cto", onSubmit: fileOnBehalfForm.onSubmit(handleCreate) }}
      footer={<ModalFooterButton formId="onbehalf-cto" handleClose={handleClose} />}>
      <ScrollArea h="70vh" type="never">
        <Stack>
          <TextInput
            size="md"
            label="Employee Name"
            required
            value={employee.name}
            rightSection={<IconDots onClick={() => setOpenEmployeeList(true)} />}
            className="border-none w-full"
            onClick={() => setOpenEmployeeList(true)}
            readOnly
            error={String(
              fileOnBehalfForm.errors.ForEmployeeId === undefined ? "" : fileOnBehalfForm.errors.ForEmployeeId
            )}
          />

          <EmployeeList
            onSelect={onHandleSelect}
            selectedRecords={selectedRecords}
            setSelectedRecords={setSelectedRecords}
          />

          <Flex
            className="w-full bg-[#559cda] py-2 rounded-lg flex flex-row justify-center items-center gap-2 cursor-pointer"
            onClick={() => setOpenDialog("OffsetCredit")}>
            <IconCalendarClock color="white" />
            <Text className="text-center text-white text-md font-medium">
              Total Credits:{leaveLedgers?.entries[0].credit}
            </Text>
          </Flex>
          <Group>
            <DateRangePickerInput
              fl="Leave Period"
              fp="Start date"
              sp="End date"
              direction="row"
              dateValue={twoDate}
              addAsterisk
              setDateValue={(date) => {
                setTwoDate(date);
                fileOnBehalfForm.setValues({
                  DateFiled: { DateFrom: date[0], DateTo: date[1] },
                });
                fileOnBehalfForm.clearFieldError(["DateFiled.DateFrom"]);
                fileOnBehalfForm.clearFieldError(["DateFiled.DateTo"]);
              }}
              dateErrors={{
                DateFrom: fileOnBehalfForm.errors["DateFiled.DateFrom"],
                DateTo: fileOnBehalfForm.errors["DateFiled.DateTo"],
              }}
              classNames={{ input: "poppins" }}
              size="md"
              className="w-full"
              styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
            />
          </Group>

          <Group grow>
            <Select
              withAsterisk
              size="md"
              radius="md"
              label="Leave Option"
              placeholder="Select leave option"
              defaultValue={String(requestData?.LeaveOption?.Id)}
              data={leaveOptions?.items.map((items: LeaveOption) => ({
                value: String(items.id),
                label: items.name,
                amount: items.amount,
              }))}
              onChange={(value) => {
                if (!value) return;
                const selected = leaveOptions?.items.find((option) => String(option.id) === value);
                if (selected) {
                  fileOnBehalfForm.setValues({
                    LeaveOption: {
                      Id: selected.id,
                      Name: selected.name,
                      Type: selected.amount,
                      Amount: selected.amount === "Whole Day" ? 1 : 0.5,
                    },
                  });
                  // fileOnBehalfForm.setFieldValue("LeaveOption.Id", Number(selected.id));
                  // fileOnBehalfForm.setFieldValue("LeaveOption.Name", selected.name);
                  // fileOnBehalfForm.setFieldValue("LeaveOption.Type", selected.amount);
                  // fileOnBehalfForm.setFieldValue("LeaveOption.Amount", selected.amount === "Whole Day" ? 1 : 0.5);
                }
                fileOnBehalfForm.clearFieldError(["LeaveOption"]);
              }}
              className="w-full sm:w-1/2"
              rightSection={<IconCaretDownFilled size={18} />}
              error={String(
                fileOnBehalfForm.errors.LeaveOption === undefined ? "" : fileOnBehalfForm.errors.LeaveOption
              )}
            />
            <TextInput
              code="cto"
              size="md"
              radius={8}
              label="Reference No."
              placeholder="Enter reference no."
              className="w-full"
              max={14}
              classNames={{ input: "poppins" }}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
              {...fileOnBehalfForm.getInputProps("ReferenceNo")}
              key={fileOnBehalfForm.key("ReferenceNo")}
            />
          </Group>
          <TextArea
            size="md"
            label="Reason"
            placeholder="Enter reason"
            withAsterisk
            className="w-full"
            classNames={{ input: "poppins" }}
            styles={{
              label: { fontSize: "16px", color: "#6d6d6d" },
            }}
            {...fileOnBehalfForm.getInputProps("Reason")}
            key={fileOnBehalfForm.key("Reason")}
            radius={8}
          />
          <FileAttachment
            label="Attachment"
            multiple={true}
            maxFiles={10}
            lz="md"
            required
            value={files}
            onChange={setFiles}
          />
        </Stack>
      </ScrollArea>
    </Modal>
  );
}
