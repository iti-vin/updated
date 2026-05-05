import { Checkbox, Flex, rem, Text } from "@mantine/core";
import { DatePickerInput, DateRangePickerInput, Select, TextArea, TextInput } from "@shared/components";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { IconCalendar } from "@tabler/icons-react";
import { useState } from "react";
import { useGlobalStore } from "@shared/store";
import { Container } from "@shared/components/container";
import PolicyCard from "../Modal/dialog/PolicyCard";
import { InputFieldType, TextField } from "@shared/components/text-field";
import { useThirteenMonthStore } from "../../store/store";
import { payrollGroupData } from "../../assets/Values";
import { useEditThirteenthMonthForm } from "@shared/hooks/useForm/13thMonth";
import { useMediaQuery } from "@mantine/hooks";

type EditCutThirteenMonthFormValues = ReturnType<typeof useEditThirteenthMonthForm>;

interface EditThirteenMonthProps {
  editForm: EditCutThirteenMonthFormValues;
}

export function OverviewTab({ editForm }: EditThirteenMonthProps) {
  const small = useMediaQuery("(max-width: 40em)");
  const { viewItems } = useThirteenMonthStore();
  const { twoDate, setTwoDate } = useGlobalStore();
  const [viewItemsPolicy, setViewItemPolicy] = useState(viewItems.policy === "Follow");
  const isPostedOrCancelled = viewItems.status == "Posted" || viewItems.status == "Cancelled";

  const handleViewFollowPolicy = () => {
    setViewItemPolicy(true);
    editForm.setValues({
      undertime: false,
      tardiness: false,
      absences: false,
    });
  };

  return (
    <Flex className="flex-col md:flex-row gap-6 h-full">
      <Container label="Detailed Information">
        <Select
          classNames={{ input: "poppins" }}
          size={small ? "xs" : "lg"}
          className="w-full"
          styles={{ label: { color: "#6d6d6d", fontSize: "16px", paddingBottom: "8px" } }}
          code="group"
          label="Payroll Group"
          placeholder="Select payroll group"
          {...editForm.getInputProps("group")}
          data={payrollGroupData}
          disabled={isPostedOrCancelled}
          withAsterisk
        />

        <DateRangePickerInput
          fl="From"
          sl="To"
          fp="Select  date"
          sp="Select  date"
          direction="row"
          dateValue={twoDate}
          addAsterisk
          setDateValue={(date) => {
            setTwoDate(date);
            editForm.setFieldValue("coverageDate.DateFrom", date[0]!);
            editForm.setFieldValue("coverageDate.DateTo", date[1]!);
            editForm.clearFieldError(["coverageDate.DateFrom"]);
            editForm.clearFieldError(["coverageDate.DateTo"]);
          }}
          classNames={{ input: "poppins" }}
          size={"md"}
          className="w-full"
          styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
          disabled={isPostedOrCancelled}
        />

        <DatePickerInput
          size="lg"
          label="Release Date"
          placeholder="Select date"
          className="w-full"
          styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
          rightSection={<IconCalendar style={{ width: rem(18), height: rem(18) }} stroke={1.5} />}
          value={editForm.getValues().releaseDate}
          setValue={(value) => editForm.setFieldValue("releaseDate", value || "")}
          disabled={isPostedOrCancelled}
        />

        <Text className="pb-2">Deductions</Text>
        <PolicyCard
          title="Follow System Policy"
          active={viewItemsPolicy}
          isDisabled={isPostedOrCancelled}
          onClick={handleViewFollowPolicy}>
          <Checkbox label="Absences" checked disabled className="mb-2 mt-3" />
          <Checkbox label="Undertime" checked disabled className="mb-2 mt-3" />
          <Checkbox label="Tardiness" checked disabled className="mb-2 mt-3" />
        </PolicyCard>

        <PolicyCard
          title="Override System Policy"
          active={!viewItemsPolicy}
          isDisabled={isPostedOrCancelled}
          onClick={() => setViewItemPolicy(false)}
          className="mt-3">
          <Checkbox
            label="Absences"
            className="mb-2 mt-3"
            disabled={isPostedOrCancelled}
            checked={!viewItemsPolicy && editForm.getValues().absences}
            onChange={(event) => editForm.setFieldValue("absences", event.currentTarget.checked)}
          />
          <Checkbox
            label="Undertime"
            className="mb-2 mt-3"
            disabled={isPostedOrCancelled}
            checked={!viewItemsPolicy && editForm.getValues().undertime}
            onChange={(event) => editForm.setFieldValue("undertime", event.currentTarget.checked)}
          />
          <Checkbox
            label="Tardiness"
            className="mb-2 mt-3"
            disabled={isPostedOrCancelled}
            checked={!viewItemsPolicy && editForm.getValues().tardiness}
            onChange={(event) => editForm.setFieldValue("tardiness", event.currentTarget.checked)}
          />
        </PolicyCard>

        <TextArea
          label="Remarks"
          rows={3}
          value={editForm.getValues().remarks || ""}
          className="w-full mt-3"
          name="Remarks"
          disabled={isPostedOrCancelled}
          onChange={(event) => {
            editForm.setFieldValue("remarks", event.target.value);
            editForm.clearFieldError("remarks");
          }}
          classNames={{ input: "poppins" }}
          // error={newForm.errors.remarks}
          size={"md"}
          styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
        />
      </Container>

      <Container label="Detailed Information">
        <TextField type={InputFieldType.TextArea} label="Status" value={viewItems.status} />
        <Flex direction={{ base: "column", sm: "row" }} className="w-full" gap={20}>
          <TextInput
            size="md"
            radius={8}
            withAsterisk
            label="Document No."
            placeholder="Enter document no"
            className="w-full"
            value={viewItems.documentNo}
            max={14}
            classNames={{ input: "poppins" }}
            disabled
            styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
          />

          <TextInput
            size="md"
            withAsterisk
            radius={8}
            label="Transaction Date"
            placeholder="Transaction Date"
            value={DateTimeUtils.getIsoDateWord(viewItems.transactionDate)}
            className="w-full"
            disabled
            max={14}
            classNames={{ input: "poppins" }}
            styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
          />
        </Flex>

        <TextInput
          label="Date Posted"
          size="lg"
          radius="md"
          placeholder="Date Posted"
          className="w-full"
          value={DateTimeUtils.getIsoDateWord(viewItems.datePosted)}
          disabled
        />
      </Container>
    </Flex>
  );
}
