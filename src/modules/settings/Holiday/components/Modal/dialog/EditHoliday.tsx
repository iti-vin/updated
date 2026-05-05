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
import { useEffect } from "react";
import { holidayTypeData, repeatData, transformViewItems } from "../../../assets/Values";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useEditHolidayForm } from "@shared/hooks/useForm/Holiday";
import { LocationItems } from "@shared/api/lookups/location";
import { IconDots } from "@tabler/icons-react";
import LocationListModal from "@shared/modules/LocationList";
import ModalFooterButton from "@shared/ui/modals/footer";
import { useLocationListStore } from "@shared/modules/store/LocationStore";

type EditHolidayFormValues = ReturnType<typeof useEditHolidayForm>;

interface EditHolidayProps extends ModalProps {
  editForm: EditHolidayFormValues;
}

export default function EditHoliday({ opened, onClose, editForm }: EditHolidayProps) {
  const small = useMediaQuery("(max-width: 40em)");
  const { twoDate, setTwoDate, setOpenLocation } = useGlobalStore();
  const { selectedRecords, setSelectedRecords } = useLocationListStore();
  const {
    setOpenDialog,
    setOpenConfirmation,
    viewItems,
    setHolidayData,
    triggerView,
    setTriggerView,
    setSelectedLocation,
  } = useHolidayStore();

  const handleUpdate = (values: typeof editForm.values) => {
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
    setTwoDate([viewItems.holidayDate.DateFrom, viewItems.holidayDate.DateTo]);
    editForm.setValues({
      code: viewItems.code,
      name: viewItems.name,
      type: viewItems.type,
      repeat: viewItems.repeat,
      location: viewItems.location,
      locationID: viewItems.locationID,
      remarks: viewItems.remarks,
      holidayDate: { DateFrom: viewItems.holidayDate.DateFrom, DateTo: viewItems.holidayDate.DateTo },
    });
    setSelectedRecords([
      {
        id: viewItems.locationID,
        name: viewItems.location,
      },
    ]);
    setSelectedLocation({
      id: viewItems.locationID,
      name: viewItems.location,
    });
  }, [triggerView, viewItems]);

  const onHandleSelectLocation = (values: LocationItems[]) => {
    const location = values[0];
    setSelectedRecords([
      {
        id: location.id,
        name: location.name,
      },
    ]);
    setSelectedLocation({
      id: location.id,
      name: location.name,
    });
    editForm.setValues({
      location: location.name,
    });
  };

  return (
    <Modal
      header="Edit Holiday"
      opened={opened}
      onClose={onClose}
      formProps={{ onSubmit: editForm.onSubmit(handleUpdate), id: "edit-holiday" }}
      footer={<ModalFooterButton handleClose={handleClose} formId="edit-holiday" labelSubmit="Update" />}>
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
              label="Holiday Code"
              placeholder="Enter holiday code"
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
              withAsterisk
              radius={8}
              label="Holiday Name"
              placeholder="Enter holiday name"
              className="w-full"
              max={14}
              classNames={{ input: "poppins" }}
              {...editForm.getInputProps("name")}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
            />
          </Flex>

          <Flex direction={{ base: "column", sm: "row" }} className="w-full" gap={20}>
            <DateRangePickerInput
              fl="Holiday Date"
              fp="Select start date"
              sp="Select end date"
              direction="row"
              dateValue={[editForm.getValues().holidayDate.DateFrom, editForm.getValues().holidayDate.DateTo]}
              addAsterisk
              setDateValue={(date) => {
                setTwoDate(date);
                editForm.setFieldValue("holidayDate.DateFrom", date[0]!);
                editForm.setFieldValue("holidayDate.DateTo", date[1]!);
                editForm.clearFieldError(["holidayDate.DateFrom"]);
                editForm.clearFieldError(["holidayDate.DateTo"]);
              }}
              dateErrors={{
                DateFrom: editForm.errors["holidayDate.DateFrom"],
                DateTo: editForm.errors["holidayDate.DateTo"],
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
              {...editForm.getInputProps("type")}
              placeholder="Select holiday type"
              error={String(editForm.errors.type === undefined ? "" : editForm.errors.type)}
              data={holidayTypeData}
              onChange={(selectedValue) => {
                const selected = holidayTypeData.find((option) => option.value === selectedValue);
                editForm.setFieldValue("type", selected?.value || "");
              }}
              withAsterisk
            />
          </Flex>

          <Flex direction={{ base: "column", sm: "row" }} className="w-full" gap={20}>
            <TextInput
              size={small ? "xs" : "md"}
              className="w-full"
              code="location"
              label="Location"
              placeholder="Select location"
              value={selectedRecords[0]?.name}
              //  value={selectedSchedule?.name}
              rightSection={<IconDots onClick={() => setOpenLocation(true)} />}
              error={typeof editForm.errors["location"] === "string" ? editForm.errors["location"] : undefined}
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
              code="repeat"
              label="Repeat"
              placeholder="Select repeat"
              {...editForm.getInputProps("repeat")}
              onChange={(selectedValue) => {
                const selected = repeatData.find((option) => option.value === selectedValue);
                editForm.setFieldValue("repeat", selected?.value || "");
              }}
              data={repeatData}
              error={String(editForm.errors.repeat === undefined ? "" : editForm.errors.repeat)}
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
