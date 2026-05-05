import "mantine-datatable/styles.layer.css";
import { Checkbox, ModalProps, Stack, Text } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import "@mantine/dates/styles.css";
import "@mantine/core/styles.css";
import "@mantine/carousel/styles.css";
import { ScrollArea, Flex, rem } from "@mantine/core";
import { DateRangePickerInput, DatePickerInput, Modal, Select, TextArea } from "@shared/components";
import { useGlobalStore } from "@shared/store";
import { IconCalendar } from "@tabler/icons-react";
import { useThirteenMonthStore } from "../../../store/store";
import { ModalNames } from "@shared/assets/enums/Modal";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { payrollGroupData } from "../../../assets/Values";
import ModalFooterButton from "@shared/ui/modals/footer";
import { useNewThirteenthMonthForm } from "@shared/hooks/useForm/13thMonth";
import PolicyCard from "./PolicyCard";

type NewFormValues = ReturnType<typeof useNewThirteenthMonthForm>;

interface NewThirteenMonthProps extends ModalProps {
  newForm: NewFormValues;
}

export default function NewThirteenMonth({ opened, onClose, newForm }: NewThirteenMonthProps) {
  const small = useMediaQuery("(max-width: 40em)");
  const { twoDate, setTwoDate } = useGlobalStore();
  const {
    setOpenDialog,
    setOpenConfirmation,
    setThirteenMonthData,
    followPolicy,
    setFollowPolicy,
    overrideAbsences,
    setOverrideAbsences,
    overrideUndertime,
    setOverrideUndertime,
    overrideTardi,
    setOverrideTardi,
    handleFollowPolicy,
  } = useThirteenMonthStore();

  const handleSubmit = (values: typeof newForm.values) => {
    let formData = new FormData();

    setThirteenMonthData({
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
    handleFollowPolicy();
    if (newForm.isDirty()) setOpenConfirmation(ModalNames.DiscardConfirmation);
    else setOpenDialog(ModalNames.Empty);
  };

  const handleOnClose = () => {
    handleFollowPolicy();
    onClose();
  };

  return (
    <Modal
      header="New 13th Month Processing"
      opened={opened}
      onClose={handleOnClose}
      formProps={{ onSubmit: newForm.onSubmit(handleSubmit), id: "new-13th-month" }}
      footer={<ModalFooterButton handleClose={handleClose} formId="new-13th-month" labelSubmit="Generate" />}>
      <ScrollArea
        className="flex flex-col gap-5 mt-3 w-full text-[#6d6d6d] relative"
        h="65vh"
        styles={{ scrollbar: { display: "none" } }}>
        <Stack className="w-full h-full gap-4">
          <Flex direction={{ base: "column", sm: "row" }} className="w-full" gap={20}>
            <Select
              classNames={{ input: "poppins" }}
              size={small ? "xs" : "md"}
              className="w-full"
              styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
              code="frequency"
              label="Payroll Group"
              {...newForm.getInputProps("group")}
              placeholder="Select payroll group"
              error={String(newForm.errors.group === undefined ? "" : newForm.errors.group)}
              data={payrollGroupData}
              onChange={(selectedValue) => {
                const selected = payrollGroupData.find((option) => option.value === selectedValue);
                newForm.setFieldValue("group", selected?.value || "");
              }}
              withAsterisk
            />
          </Flex>
          <Flex direction={{ base: "column", sm: "row" }} className="w-full" gap={20}>
            <DateRangePickerInput
              fl="From"
              sl="To"
              fp="Select  date"
              sp="Select  date"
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

            <DatePickerInput
              size="md"
              label="Release Date"
              placeholder="Select date"
              className="w-full"
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
              rightSection={<IconCalendar style={{ width: rem(18), height: rem(18) }} stroke={1.5} />}
              error={newForm.errors.releaseDate}
              value={newForm.values.releaseDate}
              setValue={(value) => newForm.setFieldValue("releaseDate", value || "")}
              key={newForm.key("releaseDate")}
              {...newForm.getInputProps("releaseDate")}
            />
          </Flex>

          <Text>Deductions</Text>

          <Flex direction={{ base: "column", sm: "row" }} className="w-full" gap={20}>
            <PolicyCard title="Follow System Policy" active={followPolicy} onClick={handleFollowPolicy}>
              <Checkbox label="Absences" checked disabled className="mb-2 mt-3" />
              <Checkbox label="Undertime" checked disabled className="mb-2 mt-3" />
              <Checkbox label="Tardiness" checked disabled className="mb-2 mt-3" />
            </PolicyCard>

            <PolicyCard title="Override System Policy" active={!followPolicy} onClick={() => setFollowPolicy(false)}>
              <Checkbox
                label="Absences"
                className="mb-2 mt-3"
                checked={!followPolicy && overrideAbsences}
                onChange={() => setOverrideAbsences(!overrideAbsences)}
              />
              <Checkbox
                label="Undertime"
                className="mb-2 mt-3"
                checked={!followPolicy && overrideUndertime}
                onChange={() => setOverrideUndertime(!overrideUndertime)}
              />
              <Checkbox
                label="Tardiness"
                className="mb-2 mt-3"
                checked={!followPolicy && overrideTardi}
                onChange={() => setOverrideTardi(!overrideTardi)}
              />
            </PolicyCard>
          </Flex>

          <TextArea
            label="Remarks"
            placeholder="Enter remarks"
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
