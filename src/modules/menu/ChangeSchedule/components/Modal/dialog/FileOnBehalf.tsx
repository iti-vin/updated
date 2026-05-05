/**
 * @version    HRDOffsetNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Fragment, useEffect } from "react";
import { ScrollArea, Stack } from "@mantine/core";
import { AbbreviatedMonthDateRange, DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useGlobalStore } from "@shared/store";
import ErrorNotification from "@shared/components/error-toast";
import ModalFooterButton from "@shared/ui/modals/footer";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { TextArea, Modal, TextInput, FormGroup, FileAttachment } from "@shared/components";
import { useChangeOfScheduleStore } from "@/modules/menu/ChangeSchedule/store";
import { FileName } from "@/modules/menu/ChangeSchedule/constant";
import { SchedulesItems } from "@/modules/menu/ChangeSchedule/assets/Types";
import ScheduleListModal from "./ScheduleListModal";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
import { handleFormatName } from "@shared/utils/sharedUtils";
import { Employee } from "@shared/api/lookups/employee";
import EmployeeList from "@shared/modules/EmployeeList";
import { FieldType } from "@shared/components/input-fields/text-input";
import { ScheduleField, ScheduleType } from "@/modules/menu/ChangeSchedule/shared/ScheduleField";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { placeholder } from "@shared/assets/data/placeholder.json";
import { OnBehalfRequestProps } from "../../../models/form.types";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useProfileQuery } from "@shared/api/lookups";
import { COSDateRangePicker } from "../../../ui/COSDateRangePicker";
import { FormName, ToastAlert } from "../../../ui/ToastAlert";
import { CheckboxField } from "../../../ui/CheckBoxField";
import RestDay from "../confirmation/RestDay";

export function FileOnBehalf({ form }: OnBehalfRequestProps) {
  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  const { setOpenEmployeeList } = useGlobalStore();

  const store = useChangeOfScheduleStore();

  const newFiles = store.files[FileName.OnBehalf] ?? [];

  const selectedSchedule = store.selectedScheduleRecord.find((item) => item.id === form.getValues().Requested.Id);

  const handleSubmit = (values: typeof form.values) => {
    const formData = new FormData();

    const datePeriodFiled = AbbreviatedMonthDateRange(values.DateFiled.DateFrom!, values.DateFiled.DateTo!);

    const generateEditLog = generateHistoryItem(
      values.Reason!,
      formatName,
      "FileOnBehalf",
      datePeriodFiled,
      employee.name
    );

    const editLog = appendHistoryItem(null, generateEditLog);

    appendFormData(formData, {
      ...values,
      DateFiled: {
        DateFrom: DateTimeUtils.isoToDateDash(values.DateFiled.DateFrom!),
        DateTo: DateTimeUtils.isoToDateDash(values.DateFiled.DateTo!),
      },
      EditLog: editLog,
      EmployeeName: employee.name,
    });

    newFiles.forEach((file) => formData.append("FileAttachment", file));

    store.setFormData(formData);
    store.setRequestData({
      ...values,
      DateFiled: {
        DateFrom: DateTimeUtils.isoToDateDash(values.DateFiled.DateFrom!),
        DateTo: DateTimeUtils.isoToDateDash(values.DateFiled.DateTo!),
      },
      EmployeeName: employee.name,
    });
    store.setOpenDialog("");
    store.setOpenConfirmation(ModalNames.OnBehalfConfirmation);
  };

  const handleClose = () => {
    if (form.isDirty()) {
      store.setOpenConfirmation(ModalNames.DiscardOnBehalf);
      return;
    }
    store.setOpenDialog("");
    form.clearErrors();
    store.clearFiles(FileName.OnBehalf);

    store.setError("");
    store.setSelectedScheduleRecord([]);
  };

  useEffect(() => {
    store.setCOSPeriod([null, null]);
    store.setIsRestDayFieldFn((value: boolean) => {
      form.setFieldValue("RestDay", value);
    });
  }, []);

  const onHandleSelectSchedule = (values: SchedulesItems[]) => {
    store.setSelectedScheduleRecord(values);

    if (values.length > 0) {
      const first = values[0];

      form.setFieldValue("Requested.Id", first.id);
      form.setFieldValue("Requested.Name", first.name);
    }

    store.setOpenSchedule(false);
  };

  const { employee, setEmployee, selectedRecords, setSelectedRecords } = useEmployeeListStore();

  const onHandleSelectEmployee = (values: Employee[]) => {
    const employee = values[0];

    setEmployee({ id: employee.id, name: employee.name });
    setOpenEmployeeList(false);
    form.setFieldValue("ForEmployeeId", employee.id);

    store.setRequestData({
      ...store.requestData,
      ForEmployeeId: employee.id,
      EmployeeName: employee.name,
    });
  };

  const handleOpen = store.openDialog === ModalNames.OnBehalf;

  const formId = "onbehalf-change-schedule";

  return (
    <Fragment>
      <Modal
        size="xl"
        opened={handleOpen}
        onClose={handleClose}
        centered
        header="File On Behalf"
        formProps={{ id: formId, onSubmit: form.onSubmit(handleSubmit) }}
        footer={<ModalFooterButton formId={formId} handleClose={handleClose} />}>
        <ScrollArea h="65vh" type="never">
          <Stack className="w-full h-full">
            <ErrorNotification errors={store.error} />

            <ToastAlert
              form={FormName.OnBehalf}
              dateFrom={form.values.DateFiled.DateFrom}
              dateTo={form.values.DateFiled.DateTo}
              employeeId={employee.id}
            />

            <TextInput
              withAsterisk
              type={FieldType.LookUp}
              label={placeholder.employeeName.label}
              placeholder={placeholder.employeeName.placeholder}
              value={employee.name}
              onClickLookUp={() => setOpenEmployeeList(true)}
              error={String(form.errors.ForEmployeeId === undefined ? "" : form.errors.ForEmployeeId)}
            />

            <FormGroup>
              <COSDateRangePicker
                dateValue={store.cosPeriod}
                onDateChange={(dateFrom, dateTo) => {
                  store.setCOSPeriod([dateFrom, dateTo]);
                  form.setFieldValue("DateFiled.DateFrom", dateFrom);
                  form.setFieldValue("DateFiled.DateTo", dateTo);
                  form.clearFieldError(["DateFiled.DateFrom"]);
                  form.clearFieldError(["DateFiled.DateTo"]);
                  store.setRestDayRange([dateFrom, dateTo]);
                }}
                dateErrors={{
                  DateFrom: form.errors["DateFiled.DateFrom"],
                  DateTo: form.errors["DateFiled.DateTo"],
                }}
              />
              <TextInput
                withAsterisk
                type={FieldType.LookUp}
                code={placeholder.requestSchedule.code}
                label={placeholder.requestSchedule.label}
                placeholder={placeholder.requestSchedule.placeholder}
                value={selectedSchedule?.name}
                onClickLookUp={() => store.setOpenSchedule(true)}
                error={typeof form.errors["Requested.Id"] === "string" ? form.errors["Requested.Id"] : undefined}
              />
            </FormGroup>
            <ScheduleField type={ScheduleType.TextInput} form={form} />

            <FormGroup>
              <CheckboxField
                label={placeholder.isRestDay.label}
                placeholder={placeholder.isRestDay.placeholder}
                disabled={!store.cosPeriod[0] || !store.cosPeriod[1]}
                checked={store.isRestDayChecked}
                onToggle={(checked) => {
                  if (checked) return store.setOpenConfirmation(ModalNames.RestDayOnBehalf);

                  store.setIsRestDayChecked(false);
                  form.setFieldValue("Requested.IsRestDay", false);
                  store.isRestDayFieldFn?.(false);
                }}
              />

              <TextInput
                label={placeholder.referenceNo.label}
                placeholder={placeholder.referenceNo.placeholder}
                maxLength={14}
                {...form.getInputProps("ReferenceNo")}
                key={form.key("ReferenceNo")}
              />
            </FormGroup>

            <TextArea
              withAsterisk
              label={placeholder.reason.label}
              name={placeholder.reason.name}
              placeholder={placeholder.reason.placeholder}
              value={form.getValues().Reason || ""}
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
              setFieldError={(msg) => form.setFieldError("FileAttachment", msg)}
              clearFieldError={() => form.clearFieldError("FileAttachment")}
              errors={form.errors.FileAttachment}
              {...form.getInputProps("FileAttachment")}
              onChange={(fileList) => {
                if (fileList.length > 0) {
                  store.setFiles(FileName.OnBehalf, fileList);
                  form.setFieldValue("FileAttachment", fileList);
                  return;
                }
                store.setFiles(FileName.OnBehalf, []);
                form.setFieldValue("FileAttachment", undefined);
              }}
            />

            <EmployeeList
              onSelect={onHandleSelectEmployee}
              selectedRecords={selectedRecords}
              setSelectedRecords={setSelectedRecords!}
            />
            <ScheduleListModal
              onSelect={onHandleSelectSchedule}
              selectedRecords={store.selectedScheduleRecord}
              setSelectedRecords={store.setSelectedScheduleRecord!}
            />

            <RestDay
              opened={store.openConfirmation === ModalNames.RestDayOnBehalf}
              onClose={() => store.setOpenConfirmation("")}
              onConfirm={() => {
                store.setIsRestDayChecked(true);
                form.setFieldValue("Requested.IsRestDay", true);
                store.setRequestData({
                  ...store.requestData,
                  Requested: { ...store.requestData.Requested, IsRestDay: true },
                });
              }}
              onCancel={() => {
                store.setOpenConfirmation(ModalNames.Empty);
              }}
            />
          </Stack>
        </ScrollArea>
      </Modal>
    </Fragment>
  );
}
