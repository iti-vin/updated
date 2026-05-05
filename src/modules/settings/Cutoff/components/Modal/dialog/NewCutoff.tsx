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
import { useNewCutoffForm } from "@shared/hooks/useForm/Cutoff";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { paymentFrequencyData, payrollGroupData, periodData } from "../../../assets/Values";
import ModalFooterButton from "@shared/ui/modals/footer";

type NewFormValues = ReturnType<typeof useNewCutoffForm>;

interface NewCutoffProps extends ModalProps {
  newForm: NewFormValues;
}

export default function NewCutoff({ opened, onClose, newForm }: NewCutoffProps) {
  const small = useMediaQuery("(max-width: 40em)");
  const { twoDate, setTwoDate } = useGlobalStore();
  const { setOpenDialog, setOpenConfirmation, setCutoffData } = useCutoffStore();

  const handleSubmit = (values: typeof newForm.values) => {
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
    setOpenConfirmation(ModalNames.RequestConfirmation);
  };
  const handleClose = () => {
    if (newForm.isDirty()) setOpenConfirmation(ModalNames.DiscardConfirmation);
    else setOpenDialog(ModalNames.Empty);
  };

  return (
    <Modal
      header="New Cutoff Period"
      opened={opened}
      onClose={onClose}
      formProps={{ onSubmit: newForm.onSubmit(handleSubmit), id: "new-cutoff" }}
      footer={<ModalFooterButton handleClose={handleClose} formId="new-cutoff" labelSubmit="Save" />}>
      <ScrollArea
        className="flex flex-col gap-5 mt-3 w-full text-[#6d6d6d] relative"
        h="65vh"
        styles={{ scrollbar: { display: "none" } }}>
        <Stack className="w-full h-full gap-4">
          <Flex direction={{ base: "column", sm: "row" }} className="w-full" gap={20}>
            <TextInput
              size="md"
              radius={8}
              withAsterisk
              label="Cutoff Period Code"
              placeholder="Enter cutoff period code"
              className="w-full"
              {...newForm.getInputProps("code")}
              max={14}
              classNames={{ input: "poppins" }}
              error={String(newForm.errors.code === undefined ? "" : newForm.errors.code)}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
            />

            <TextInput
              size="md"
              withAsterisk
              radius={8}
              label="Cutoff Period Name"
              placeholder="Enter cutoff period name"
              {...newForm.getInputProps("name")}
              className="w-full"
              max={14}
              classNames={{ input: "poppins" }}
              error={String(newForm.errors.name === undefined ? "" : newForm.errors.name)}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
            />
          </Flex>

          <Flex direction={{ base: "column", sm: "row" }} className="w-full" gap={20}>
            <DateRangePickerInput
              fl="Coverage Dates"
              fp="Select start date"
              sp="Select end date"
              direction="row"
              dateValue={[newForm.getValues().coverageDate.DateFrom, newForm.getValues().coverageDate.DateTo]}
              addAsterisk
              setDateValue={(date) => {
                setTwoDate(date);
                newForm.setFieldValue("coverageDate.DateFrom", date[0]!);
                newForm.setFieldValue("coverageDate.DateTo", date[1]!);
                newForm.clearFieldError(["coverageDate.DateFrom"]);
                newForm.clearFieldError(["coverageDate.DateTo"]);
              }}
              dateErrors={{
                DateFrom: newForm.errors["coverageDate.DateFrom"],
                DateTo: newForm.errors["coverageDate.DateTo"],
              }}
              classNames={{ input: "poppins" }}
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
              code="frequency"
              label="Payment Frequency"
              {...newForm.getInputProps("paymentFrequency")}
              placeholder="Select payment frequency"
              error={String(newForm.errors.paymentFrequency === undefined ? "" : newForm.errors.paymentFrequency)}
              data={paymentFrequencyData}
              onChange={(selectedValue) => {
                const selected = paymentFrequencyData.find((option) => option.value === selectedValue);
                newForm.setFieldValue("paymentFrequency", selected?.value || "");
                newForm.setFieldValue("period", "");
              }}
              withAsterisk
            />

            <Select
              classNames={{ input: "poppins" }}
              size={small ? "xs" : "md"}
              className="w-full"
              styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
              code="period"
              label="Period"
              placeholder="Select period"
              {...newForm.getInputProps("period")}
              onChange={(selectedValue) => {
                const selected = periodData.find((option) => option.value === selectedValue);
                newForm.setFieldValue("period", selected?.value || "");
              }}
              data={
                newForm.getValues().paymentFrequency === "Monthly"
                  ? [{ value: "Period 1", label: "Period 1" }]
                  : periodData
              }
              error={String(newForm.errors.period === undefined ? "" : newForm.errors.period)}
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
              label="Payroll Group"
              data={payrollGroupData}
              {...newForm.getInputProps("payrollGroup")}
              onChange={(selectedValue) => {
                const selected = payrollGroupData.find((option) => option.value === selectedValue);
                newForm.setFieldValue("payrollGroup", selected?.value || "");
              }}
              placeholder="Select payroll group"
              error={String(newForm.errors.payrollGroup === undefined ? "" : newForm.errors.payrollGroup)}
              withAsterisk
            />

            <DatePickerInput
              size="md"
              label="Pay Date"
              required
              placeholder="Select date"
              className="w-full"
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
              rightSection={<IconCalendar style={{ width: rem(18), height: rem(18) }} stroke={1.5} />}
              error={newForm.errors.date}
              value={newForm.values.date}
              setValue={(value) => newForm.setFieldValue("date", value)}
              key={newForm.key("date")}
              {...newForm.getInputProps("date")}
            />
          </Flex>

          <TextArea
            label="Remarks"
            withAsterisk
            rows={3}
            value={newForm.getValues().remarks || ""}
            onChange={(event) => {
              newForm.setFieldValue("remarks", event.target.value);
              newForm.clearFieldError("remarks");
            }}
            className="w-full"
            name="Remarks"
            classNames={{ input: "poppins" }}
            error={newForm.errors.remarks}
            size={"md"}
            styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
          />
        </Stack>
      </ScrollArea>
    </Modal>
  );
}
