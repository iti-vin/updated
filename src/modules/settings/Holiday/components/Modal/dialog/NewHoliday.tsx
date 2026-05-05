import "mantine-datatable/styles.layer.css";
import { ModalProps, Stack } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import "@mantine/dates/styles.css";
import "@mantine/core/styles.css";
import "@mantine/carousel/styles.css";
import { ScrollArea, Flex } from "@mantine/core";
import { DateRangePickerInput, Modal, Select, TextArea, TextInput } from "@shared/components";
import { useGlobalStore } from "@shared/store";
import { useHolidayStore } from "../../../store/store";
import { ModalNames } from "@shared/assets/enums/Modal";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { holidayTypeData, repeatData } from "../../../assets/Values";
import { useNewHolidayForm } from "@shared/hooks/useForm/Holiday";
import { IconDots } from "@tabler/icons-react";
import LocationListModal from "@shared/modules/LocationList";
import { LocationItems } from "../../../models/response/holidayModel";
import ModalFooterButton from "@shared/ui/modals/footer";
import { useLocationListStore } from "@shared/modules/store/LocationStore";
type NewFormValues = ReturnType<typeof useNewHolidayForm>;

interface NewHolidayProps extends ModalProps {
  newForm: NewFormValues;
}

export default function NewHoliday({ opened, onClose, newForm }: NewHolidayProps) {
  const small = useMediaQuery("(max-width: 40em)");
  const { twoDate, setTwoDate, setOpenLocation } = useGlobalStore();
  const { setOpenDialog, setOpenConfirmation, setHolidayData, setSelectedLocation } = useHolidayStore();

  const { selectedRecords, setSelectedRecords } = useLocationListStore();

  const handleSubmit = (values: typeof newForm.values) => {
    let formData = new FormData();
    setHolidayData({
      ...values,
      holidayDate: {
        DateFrom: DateTimeUtils.getIsoDateToIso(twoDate[0]!),
        DateTo: DateTimeUtils.getIsoDateToIso(twoDate[1]!),
      },
    });

    appendFormData(formData, {
      ...values,
      holidayDate: {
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

  const onHandleSelectLocation = (values: LocationItems[]) => {
    const location = values[0];
    setSelectedLocation(location);
    newForm.setValues({
      location: location.name,
    });
  };

  return (
    <Modal
      header="New Holiday"
      opened={opened}
      onClose={onClose}
      formProps={{ onSubmit: newForm.onSubmit(handleSubmit), id: "add-holiday" }}
      footer={
        <ModalFooterButton
          handleClose={handleClose}
          formId="add-holiday"
          labelSubmit="Save"
          disabled={!newForm.isValid()}
        />
      }>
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
              label="Holiday Code"
              placeholder="Enter holiday code"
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
              label="Holiday Name"
              placeholder="Enter holiday name"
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
              fl="Holiday Date"
              fp="Select start date"
              sp="Select end date"
              direction="row"
              dateValue={[newForm.getValues().holidayDate.DateFrom, newForm.getValues().holidayDate.DateTo]}
              addAsterisk
              setDateValue={(date) => {
                setTwoDate(date);
                newForm.setFieldValue("holidayDate.DateFrom", date[0]!);
                newForm.setFieldValue("holidayDate.DateTo", date[1]!);
                newForm.clearFieldError(["holidayDate.DateFrom"]);
                newForm.clearFieldError(["holidayDate.DateTo"]);
              }}
              dateErrors={{
                DateFrom: newForm.errors["holidayDate.DateFrom"],
                DateTo: newForm.errors["holidayDate.DateTo"],
              }}
              classNames={{ input: "poppins" }}
              size={"md"}
              className="w-full"
              styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
            />

            <Select
              classNames={{ input: "poppins" }}
              size={small ? "xs" : "md"}
              className="w-full"
              styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
              code="type"
              label="Holiday Type"
              {...newForm.getInputProps("type")}
              placeholder="Select holiday type"
              error={String(newForm.errors.type === undefined ? "" : newForm.errors.type)}
              data={holidayTypeData}
              onChange={(selectedValue) => {
                const selected = holidayTypeData.find((option) => option.value === selectedValue);
                newForm.setFieldValue("type", selected?.value || "");
              }}
              withAsterisk
            />
          </Flex>

          <Flex direction={{ base: "column", sm: "row" }} className="w-full" gap={20}>
            <TextInput
              size={small ? "xs" : "md"}
              className="w-full"
              code="schedule"
              label="Location"
              placeholder="Select location"
              {...newForm.getInputProps("location")}
              //  value={selectedSchedule?.name}
              rightSection={<IconDots onClick={() => setOpenLocation(true)} />}
              error={typeof newForm.errors["location"] === "string" ? newForm.errors["location"] : undefined}
              onClick={() => setOpenLocation(true)}
              readOnly
              withAsterisk
            />

            <LocationListModal
              onSelect={onHandleSelectLocation}
              selectedLocation={selectedRecords}
              setSelectedLocation={setSelectedRecords!}
            />

            <Select
              classNames={{ input: "poppins" }}
              size={small ? "xs" : "md"}
              className="w-full"
              styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
              code="period"
              label="Repeat"
              placeholder="Select repeat"
              {...newForm.getInputProps("repeat")}
              onChange={(selectedValue) => {
                const selected = repeatData.find((option) => option.value === selectedValue);
                newForm.setFieldValue("repeat", selected?.value || "");
              }}
              data={repeatData}
              error={String(newForm.errors.repeat === undefined ? "" : newForm.errors.repeat)}
            />
          </Flex>

          <TextArea
            label="Remarks"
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
