/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { useEffect, useState } from "react";
import { Stack } from "@mantine/core";
import { useOfficialBusinessStore } from "@/modules/menu/OfficialBusiness/store";
import { useGlobalStore } from "@shared/store";
import EmployeeList from "@shared/modules/EmployeeList";
import { ModalNames } from "@shared/assets/enums/Modal";
import { Employee } from "@shared/api/lookups/employee";
import ModalFooterButton from "@shared/ui/modals/footer";
import { DateTimeUtils, MonthDateSameDay } from "@shared/utils/DateTimeUtils";
import { appendFormData } from "@shared/hooks/useAppendForm";
import ErrorNotification from "@shared/components/error-toast";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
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

import { useOfficialBusinessContext } from "../../../context";
import { FieldType } from "@shared/components/input-fields/text-input";
import { handleFormatName, resolveLookupName, toTitleCase } from "@shared/utils/sharedUtils";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { LocationItems } from "@shared/api/lookups/location";
import LocationList from "@shared/modules/maintenance/Locations";
import { placeholder } from "shared/assets/data/placeholder.json";
import { FileName } from "../../../constant";
import { OnBehalfRequestProps } from "../../../models/form.types";
import { useLocationListStore } from "@shared/modules/store/LocationStore";
import { useProfileQuery } from "@shared/api/lookups";
import { useSetTimer } from "@shared/utils/SetTimer";

export default function FileOnBehalf({ form }: OnBehalfRequestProps) {
  const { files, setFiles, ...props } = useOfficialBusinessStore();

  const newFiles = files[FileName.OnBehalf] ?? [];

  const { onFetchMaintenanceBranch } = useOfficialBusinessContext();
  const { setOpenEmployeeList } = useGlobalStore();
  const [openLoc, setOpenLoc] = useState(false);

  useEffect(() => {
    if (props.branchId != "") {
      onFetchMaintenanceBranch(String(props.branchId));
    }
  }, [props.branchId]);

  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);
  const dateToHistory = MonthDateSameDay(form.getValues().DateFrom!, form.getValues().DateTo!);

  const handleSubmit = (values: typeof form.values) => {
    const formData = new FormData();

    const generateEditLog = generateHistoryItem(
      values.Reason,
      formatName,
      "FileOnBehalf",
      dateToHistory,
      employee.name
    );
    const editLog = appendHistoryItem(null, generateEditLog);

    props.setRequestData({
      ...values,
      DateFrom: DateTimeUtils.isoToDateDash(values.DateFrom!),
      DateTo: DateTimeUtils.isoToDateDash(values.DateTo!),
      TimeIn: values.TimeIn,
      TimeOut: values.TimeOut,
      ReferenceNo: values.ReferenceNo,
      LocationBranchId: values.LocationBranchId ?? 0,
      LocationBranch: resolveLookupName(branchArray, Number(values?.LocationBranchId)) ?? "",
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
    props.setFormData(formData);
    props.setOpenConfirmation(ModalNames.OnBehalfConfirmation);
    props.setOpenDialog(ModalNames.Empty);
  };

  const handleOpen = props.openDialog === ModalNames.OnBehalf;

  const handleClose = () => {
    if (form.isDirty()) {
      props.setOpenConfirmation(ModalNames.DiscardConfirmation);
    } else {
      props.setOpenDialog(ModalNames.Empty);
      props.setOBPeriod([null, null]);
      setSelectedRecords([]);
      props.setBranches([]);
      form.clearErrors();
      props.setError("");
    }
  };

  const { employee, setEmployee, selectedRecords, setSelectedRecords } = useEmployeeListStore();

  const locationStore = useLocationListStore();

  const onHandleSelectEmployee = (values: Employee[]) => {
    const selectedEmployee = values[0];
    setEmployee({ id: selectedEmployee.id, name: selectedEmployee.name });
    setOpenEmployeeList(false);
    form.setFieldValue("ForEmployeeId", selectedEmployee.id);
  };

  const handleSelectLocation = (selectedLocations: LocationItems[]) => {
    if (selectedLocations.length > 0) {
      const selectedLocation = selectedLocations[0];
      props.setBranchId(selectedLocation.name);
      form.setFieldValue("LocationId", selectedLocation.id);
      form.setFieldValue("Location", selectedLocation.name);
      form.setFieldValue("LocationBranch", undefined);
      form.setFieldValue("LocationBranchId", undefined);
    }
  };

  const branchArray = Object.values(props.branches).map((item) => ({
    value: item.id.toString(),
    label: toTitleCase(item.name),
  }));

  const formId = "onbehalf-official-business";

  const isBranchEmpty = props.branches.length === 0;

  useSetTimer(() => props.setError(""), props.error != "");

  return (
    <Modal
      size="xl"
      opened={handleOpen}
      onClose={handleClose}
      header="File On Behalf"
      formProps={{ id: formId, onSubmit: form.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton formId={formId} handleClose={handleClose} />}>
      <Stack className="w-full h-full" gap={15}>
        <ErrorNotification errors={props.error} />
        <TextInput
          withAsterisk
          type={FieldType.LookUp}
          label={placeholder.employeeName.label}
          placeholder={placeholder.employeeName.placeholder}
          value={employee.name}
          onClickLookUp={() => {
            setOpenEmployeeList(true);
            setSelectedRecords([{ id: employee.id, name: employee.name }]);
          }}
          error={String(form.errors.ForEmployeeId === undefined ? "" : form.errors.ForEmployeeId)}
        />

        <DateRangePickerInput
          fl={placeholder.obPeriod.label}
          addAsterisk
          direction="row"
          dateValue={props.obPeriod}
          setDateValue={(date) => {
            props.setOBPeriod(date);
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
              locationStore.setSelectedRecords([{ id: form.values.LocationId!, name: form.values.Location! }]);
              setOpenLoc(true);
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
            {...form.getInputProps("LocationBranchId")}
            key={form.key("LocationBranchId")}
            error={String(form.errors.LocationBranchId === undefined ? "" : form.errors.LocationBranchId)}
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
          onChange={(event) => {
            form.setFieldValue("Reason", event.target.value);
            form.clearFieldError("Reason");
          }}
          onBlur={(value) => form.setFieldValue("Reason", value.target.value.trim() || "")}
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
              setFiles(FileName.OnBehalf, fileList);
              form.setFieldValue("FileAttachment", fileList);
              return;
            }
            setFiles(FileName.OnBehalf, []);
            form.setFieldValue("FileAttachment", undefined);
          }}
        />
      </Stack>

      <EmployeeList
        onSelect={onHandleSelectEmployee}
        selectedRecords={selectedRecords}
        setSelectedRecords={setSelectedRecords!}
      />

      <LocationList
        opened={openLoc}
        onClose={() => setOpenLoc(false)}
        onSelect={handleSelectLocation}
        selectedLocations={locationStore.selectedRecords}
        setSelectedLocations={locationStore.setSelectedRecords}
      />
    </Modal>
  );
}
