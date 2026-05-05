import "mantine-datatable/styles.layer.css";
import { ModalProps, Stack } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import "@mantine/dates/styles.css";
import "@mantine/core/styles.css";
import "@mantine/carousel/styles.css";
import { ScrollArea, Flex, rem } from "@mantine/core";
import { DateRangePickerInput, DatePickerInput, Modal, Select, TextArea, TextInput } from "@shared/components";
import { useGlobalStore } from "@shared/store";
import { IconCalendar } from "@tabler/icons-react";
import { useCutoffStore } from "../../../store/store";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useEditCutoffForm } from "@shared/hooks/useForm/Cutoff";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { useEffect } from "react";
import { paymentFrequencyData, payrollGroupData, periodData, transformViewItems } from "../../../assets/Values";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import ModalFooterButton from "@shared/ui/modals/footer";

type EditCutoffFormValues = ReturnType<typeof useEditCutoffForm>;

interface EditCutoffProps extends ModalProps {
  editForm: EditCutoffFormValues;
}

export default function EditCutoff({ opened, onClose, editForm }: EditCutoffProps) {
  const small = useMediaQuery("(max-width: 40em)");
  const { twoDate, setTwoDate } = useGlobalStore();
  const { setOpenDialog, setOpenConfirmation, viewItems, setCutoffData, triggerView, setTriggerView } =
    useCutoffStore();

  const handleUpdate = (values: typeof editForm.values) => {
    let formData = new FormData();
    setCutoffData({
      ...values,
      coverageDate: {
        DateFrom: DateTimeUtils.getIsoDateToIso(twoDate[0]!),
        DateTo: DateTimeUtils.getIsoDateToIso(twoDate[1]!),
      },
    });

    appendFormData(formData, {
      ...values,
      coverageDate: {
        DateFrom: DateTimeUtils.getIsoDateToIso(twoDate[0]!),
        DateTo: DateTimeUtils.getIsoDateToIso(twoDate[1]!),
      },
    });
    setOpenDialog(ModalNames.Empty);
    setOpenConfirmation(ModalNames.DetailsConfirmation);
  };

  const handleClose = () => {
    // Compare the editForm Vales and View Item. If the same it will trigger the Discard Confirmation
    const isDirty = JSON.stringify(editForm.values) !== JSON.stringify(transformViewItems(viewItems));

    if (isDirty) setOpenConfirmation(ModalNames.DiscardConfirmation);
    else {
      setOpenDialog(ModalNames.Empty);
      editForm.reset();
      setTriggerView(false);
    }
  };

  useEffect(() => {
    setTwoDate([viewItems.coverageDate.DateFrom, viewItems.coverageDate.DateTo]);
    editForm.setValues({
      code: viewItems.code,
      name: viewItems.name,
      period: viewItems.period,
      payrollGroup: viewItems.payrollGroup,
      paymentFrequency: viewItems.paymentFrequency,
      date: viewItems.payDate,
      remarks: viewItems.remarks,
      coverageDate: { DateFrom: viewItems.coverageDate.DateFrom, DateTo: viewItems.coverageDate.DateTo },
    });
  }, [triggerView]);

  return (
    <Modal
      header="Edit Cutoff Period"
      opened={opened}
      onClose={onClose}
      formProps={{ onSubmit: editForm.onSubmit(handleUpdate), id: "edit-cutoff" }}
      footer={<ModalFooterButton handleClose={handleClose} formId="edit-cutoff" labelSubmit="Update" />}>
      <ScrollArea
        className="flex flex-col gap-5 mt-3 w-full text-[#6d6d6d] relative"
        h="65vh"
        styles={{ scrollbar: { display: "none" } }}>
        <Stack className="w-full h-full gap-4">
          <Flex direction={{ base: "column", sm: "row" }} className="w-full" gap={20}>
            <TextInput
              code="cto"
              size="md"
              radius={8}
              withAsterisk
              label="Cutoff Period Code"
              placeholder="Enter cutoff period code"
              className="w-full"
              {...editForm.getInputProps("code")}
              max={14}
              error={String(editForm.errors.code === undefined ? "" : editForm.errors.code)}
              classNames={{ input: "poppins" }}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
            />

            <TextInput
              code="cto"
              size="md"
              radius={8}
              label="Cutoff Period Name"
              placeholder="Enter cutoff period name"
              className="w-full"
              max={14}
              classNames={{ input: "poppins" }}
              {...editForm.getInputProps("name")}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
            />
          </Flex>

          <Flex direction={{ base: "column", sm: "row" }} className="w-full" gap={20}>
            <DateRangePickerInput
              fl="Coverage Dates"
              fp="Select start date"
              sp="Select end date"
              direction="row"
              dateValue={twoDate}
              addAsterisk
              classNames={{ input: "poppins" }}
              setDateValue={(date) => {
                setTwoDate(date);
                editForm.setFieldValue("coverageDate.DateFrom", date[0]!);
                editForm.setFieldValue("coverageDate.DateTo", date[1]!);
                editForm.clearFieldError(["coverageDate.DateFrom"]);
                editForm.clearFieldError(["coverageDate.DateTo"]);
              }}
              dateErrors={{
                DateFrom: editForm.errors["coverageDate.DateFrom"],
                DateTo: editForm.errors["coverageDate.DateTo"],
              }}
              size={"md"}
              className="w-full"
              styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
            />
          </Flex>

          <Flex direction={{ base: "column", sm: "row" }} className="w-full" gap={20}>
            <Select
              classNames={{ input: "poppins" }}
              size={small ? "xs" : "md"}
              className="w-full"
              styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
              code="schedule"
              label="Payment Frequency"
              placeholder="Select payment frequency"
              {...editForm.getInputProps("paymentFrequency")}
              data={paymentFrequencyData}
              onChange={(selectedValue) => {
                const selected = paymentFrequencyData.find((option) => option.value === selectedValue);
                editForm.setFieldValue("paymentFrequency", selected?.value || "");
                editForm.setFieldValue("period", "");
              }}
              withAsterisk
            />

            <Select
              classNames={{ input: "poppins" }}
              size={small ? "xs" : "md"}
              className="w-full"
              styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
              code="schedule"
              label="Period"
              {...editForm.getInputProps("period")}
              placeholder="Select period"
              onChange={(selectedValue) => {
                const selected = periodData.find((option) => option.value === selectedValue);
                editForm.setFieldValue("period", selected?.value || "");
              }}
              data={
                editForm.getValues().paymentFrequency === "Monthly"
                  ? [{ value: "Period 1", label: "Period 1" }]
                  : periodData
              }
              withAsterisk
            />
          </Flex>

          <Flex direction={{ base: "column", sm: "row" }} className="w-full" gap={20}>
            <Select
              classNames={{ input: "poppins" }}
              size={small ? "xs" : "md"}
              className="w-full"
              styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
              code="schedule"
              label="Payroll group"
              {...editForm.getInputProps("payrollGroup")}
              placeholder="Select payroll group"
              data={payrollGroupData}
              onChange={(selectedValue) => {
                const selected = payrollGroupData.find((option) => option.value === selectedValue);
                editForm.setFieldValue("payrollGroup", selected?.value || "");
              }}
              withAsterisk
            />

            <DatePickerInput
              size="md"
              label="Date"
              required
              placeholder="Select Date"
              className="w-full"
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
              rightSection={<IconCalendar style={{ width: rem(18), height: rem(18) }} stroke={1.5} />}
              value={editForm.getValues().date}
              setValue={(value) => editForm.setFieldValue("date", value)}
            />
          </Flex>

          <TextArea
            label="Remarks"
            withAsterisk
            rows={3}
            className="w-full"
            name="Remarks"
            value={editForm.getValues().remarks || ""}
            onChange={(event) => {
              editForm.setFieldValue("remarks", event.target.value);
              editForm.clearFieldError("remarks");
            }}
            error={editForm.errors.remarks}
            classNames={{ input: "poppins" }}
            size={"md"}
            styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
          />
        </Stack>
      </ScrollArea>
    </Modal>
  );
}
