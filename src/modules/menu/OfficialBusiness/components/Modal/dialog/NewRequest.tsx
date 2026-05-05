/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { useEffect, useState } from "react";
import { Stack } from "@mantine/core";
import { ModalNames } from "@shared/assets/enums/Modal";
import ModalFooterButton from "@shared/ui/modals/footer";
import { DateTimeUtils, MonthDateSameDay } from "@shared/utils/DateTimeUtils";
import { appendFormData } from "@shared/hooks/useAppendForm";
import ErrorNotification from "@shared/components/error-toast";
import {
  DateRangePickerInput,
  FileAttachment,
  FormGroup,
  Modal,
  Select,
  TextArea,
  TextInput,
  TimePickerInput,
} from "@shared/components";
import { useOfficialBusinessStore } from "../../../store";
import { useOfficialBusinessContext } from "../../../context";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { FieldType } from "@shared/components/input-fields/text-input";
import { useLocationListStore } from "@shared/modules/store/LocationStore";
import { LocationItems } from "@/modules/settings/Holiday/models/response/holidayModel";
import LocationList from "@shared/modules/maintenance/Locations";
import { placeholder } from "shared/assets/data/placeholder.json";
import { NewRequestProps } from "../../../models/form.types";
import { FileName } from "../../../constant";
import { handleFormatName, resolveLookupName, toTitleCase } from "@shared/utils/sharedUtils";
import { useProfileQuery } from "@shared/api/lookups";
import { useSetTimer } from "@shared/utils/SetTimer";

export default function NewRequest({ form }: NewRequestProps) {
  const store = useOfficialBusinessStore();

  const { onFetchMaintenanceBranch } = useOfficialBusinessContext();

  const [openLoc, setOpenLoc] = useState(false);

  const newFiles = store.files[FileName.New] ?? [];

  const branchArray = Object.values(store.branches).map((item) => ({
    value: item.id.toString(),
    label: toTitleCase(item.name),
  }));

  useEffect(() => {
    if (store.branchId != "") {
      onFetchMaintenanceBranch(String(store.branchId));
    }
  }, [store.branchId]);

  const { data: profile } = useProfileQuery();
  const handleSubmit = (values: typeof form.values) => {
    const formData = new FormData();

    const employeeName = profile?.personalInformation.name;
    const formatName = handleFormatName(employeeName);
    const dateToHistory = MonthDateSameDay(form.getValues().DateFrom!, form.getValues().DateTo!);
    const generateEditLog = generateHistoryItem(values.Reason, formatName, "New", dateToHistory);
    const editLog = appendHistoryItem(null, generateEditLog);
    store.setRequestData({
      ...values,
      DateFrom: DateTimeUtils.isoToDateDash(values.DateFrom!),
      DateTo: DateTimeUtils.isoToDateDash(values.DateTo!),
      TimeIn: values.TimeIn,
      TimeOut: values.TimeOut,
      ReferenceNo: values.ReferenceNo,
      LocationBranchId: values.LocationBranchId,
      LocationBranch: resolveLookupName(branchArray, Number(values?.LocationBranchId)),
    });

    appendFormData(formData, {
      ...values,
      DateFrom: DateTimeUtils.isoToDateDash(values.DateFrom!),
      DateTo: DateTimeUtils.isoToDateDash(values.DateTo!),
      TimeIn: values.TimeIn,
      TimeOut: values.TimeOut,
      EditLog: editLog,
      LocationBranchId: values.LocationBranchId ?? 0,
      LocationBranch: resolveLookupName(branchArray, Number(values.LocationBranchId)) ?? "",
    });
    newFiles.forEach((file) => formData.append("FileAttachment", file));
    store.setFormData(formData);
    store.setOpenConfirmation(ModalNames.RequestConfirmation);
    store.setOpenDialog(ModalNames.Empty);
  };

  const handleOpen = store.openDialog === ModalNames.New;

  const handleClose = () => {
    if (form.isDirty()) {
      store.setOpenConfirmation(ModalNames.DiscardConfirmation);
      return;
    } else {
      store.setOpenDialog(ModalNames.Empty);
      store.setOBPeriod([null, null]);
      setSelectedRecords([]);
      store.setBranches([]);
      form.clearErrors();
      store.setError("");
    }
  };

  const { selectedRecords, setSelectedRecords } = useLocationListStore();

  const handleSelect = (selectedLocations: LocationItems[]) => {
    if (selectedLocations.length > 0) {
      const selectedLocation = selectedLocations[0];
      store.setBranchId(selectedLocation.name);
      form.setFieldValue("LocationId", selectedLocation.id);
      form.setFieldValue("Location", selectedLocation.name);
      form.setFieldValue("LocationBranch", undefined);
      form.setFieldValue("LocationBranchId", undefined);
    }
  };

  const formId = "new-request-official-business";

  const isBranchEmpty = store.branches.length === 0;

  useSetTimer(() => store.setError(""), store.error != "");

  return (
    <Modal
      size="xl"
      opened={handleOpen}
      onClose={handleClose}
      header="New Request"
      formProps={{ id: formId, onSubmit: form.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton formId={formId} handleClose={handleClose} />}>
      <Stack className="w-full h-full">
        <ErrorNotification errors={store.error} />

        <DateRangePickerInput
          addAsterisk
          fl={placeholder.obPeriod.label}
          direction="row"
          dateValue={store.obPeriod}
          setDateValue={(date) => {
            store.setOBPeriod(date);
            form.setFieldValue("DateFrom", date[0]);
            form.setFieldValue("DateTo", date[1]);
            form.clearFieldError(["DateFrom"]);
            form.clearFieldError(["DateTo"]);
          }}
          dateErrors={{
            DateFrom: form.errors["DateFrom"],
            DateTo: form.errors["DateTo"],
          }}
        />

        <FormGroup>
          <TimePickerInput
            required
            size="md"
            label={placeholder.obTimeIn.label}
            value={form.values.TimeIn}
            setValue={(e) => {
              form.setFieldValue("TimeIn", e!);
            }}
            {...form.getInputProps("TimeIn")}
            key={form.key("TimeIn")}
            error={form.errors.TimeIn}
          />
          <TimePickerInput
            required
            size="md"
            label={placeholder.obTimeOut.label}
            value={form.values.TimeOut}
            setValue={(e) => {
              form.setFieldValue("TimeOut", e!);
            }}
            {...form.getInputProps("TimeOut")}
            key={form.key("TimeOut")}
            error={form.errors.TimeOut}
          />
        </FormGroup>

        <FormGroup>
          <TextInput
            withAsterisk
            type={FieldType.LookUp}
            label={placeholder.location.label}
            placeholder={placeholder.location.placeholder}
            value={form.values.Location}
            onClickLookUp={() => {
              setOpenLoc(true);
              setSelectedRecords([{ id: form.values.LocationId!, name: form.values.Location! }]);
            }}
            {...form.getInputProps("LocationId")}
            key={form.key("LocationId")}
            error={typeof form.errors["LocationId"] === "string" ? form.errors["LocationId"] : undefined}
          />

          <Select
            label={placeholder.branch.label}
            placeholder={isBranchEmpty ? "" : placeholder.branch.placeholder}
            isDisabled={isBranchEmpty}
            data={branchArray}
            allowDeselect={false}
            error={String(form.errors.LocationBranchId === undefined ? "" : form.errors.LocationBranchId)}
            {...form.getInputProps("LocationBranchId")}
            key={form.key("LocationBranchId")}
          />

          <TextInput
            label={placeholder.referenceNo.label}
            placeholder={placeholder.referenceNo.placeholder}
            maxLength={14}
            {...form.getInputProps("ReferenceNo")}
            key={form.key("ReferenceNo")}
            onBlur={(value) => form.setFieldValue("ReferenceNo", value.target.value.trim() || "")}
          />
        </FormGroup>

        <TextArea
          withAsterisk
          label={placeholder.reason.label}
          placeholder={placeholder.reason.placeholder}
          name={placeholder.reason.name}
          value={form.getValues().Reason || ""}
          onBlur={(value) => form.setFieldValue("Reason", value.target.value.trim() || "")}
          onChange={(event) => {
            form.setFieldValue("Reason", event.target.value);
            form.clearFieldError("Reason");
          }}
          error={form.errors.Reason}
        />
        <FileAttachment
          required
          label={placeholder.attachment.label}
          multiple={true}
          maxFiles={10}
          lz="md"
          value={newFiles}
          errors={form.errors.FileAttachment}
          {...form.getInputProps("FileAttachment")}
          onChange={(fileList) => {
            if (fileList.length > 0) {
              store.setFiles(FileName.New, fileList);
              form.setFieldValue("FileAttachment", fileList);
              return;
            }
            store.setFiles(FileName.New, []);
            form.setFieldValue("FileAttachment", undefined);
          }}
        />
      </Stack>

      <LocationList
        opened={openLoc}
        onClose={() => setOpenLoc(false)}
        onSelect={handleSelect}
        selectedLocations={selectedRecords}
        setSelectedLocations={setSelectedRecords}
      />
    </Modal>
  );
}
