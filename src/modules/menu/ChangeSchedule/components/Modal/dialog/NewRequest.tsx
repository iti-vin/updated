/**
 * @version    HRDOffsetNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Fragment, useState } from "react";
import { ScrollArea, Stack } from "@mantine/core";
import { AbbreviatedMonthDateRange, DateTimeUtils } from "@shared/utils/DateTimeUtils";
import ErrorNotification from "@shared/components/error-toast";
import ModalFooterButton from "@shared/ui/modals/footer";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { useChangeOfScheduleStore } from "../../../store";
import { TextArea, Modal, TextInput, FormGroup, FileAttachment } from "@shared/components";
import { FileName } from "../../../constant";
import { SchedulesItems } from "../../../assets/Types";
import ScheduleListModal from "./ScheduleListModal";
import { ScheduleField, ScheduleType } from "../../../shared/ScheduleField";
import { FieldType } from "@shared/components/input-fields/text-input";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { placeholder } from "@shared/assets/data/placeholder.json";
import { NewRequestProps } from "../../../models/form.types";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useProfileQuery } from "@shared/api/lookups";
import { handleFormatName } from "@shared/utils/sharedUtils";
import { COSDateRangePicker } from "../../../ui/COSDateRangePicker";
import { FormName, ToastAlert } from "../../../ui/ToastAlert";
import RestDay from "../confirmation/RestDay";
import { CheckboxField } from "../../../ui/CheckBoxField";

export function NewRequest({ form }: NewRequestProps) {
  const [pendingRestDay, setPendingRestDay] = useState<boolean | null>(null);

  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  const store = useChangeOfScheduleStore();

  const selectedSchedule = store.selectedScheduleRecord.find((item) => item.id === form.getValues().Requested.Id);

  const newFiles = store.files[FileName.New] ?? [];

  const handleOpen = store.openDialog === ModalNames.New;

  const handleSubmit = (values: typeof form.values) => {
    const formData = new FormData();

    const datePeriodFiled = AbbreviatedMonthDateRange(values.DateFiled.DateFrom!, values.DateFiled.DateTo!);

    const generateEditLog = generateHistoryItem(values.Reason!, formatName, "New", datePeriodFiled);

    const editLog = appendHistoryItem(null, generateEditLog);

    appendFormData(formData, {
      ...values,
      DateFiled: {
        DateFrom: DateTimeUtils.isoToDateDash(values.DateFiled.DateFrom!),
        DateTo: DateTimeUtils.isoToDateDash(values.DateFiled.DateTo!),
      },
      EditLog: editLog,
    });

    newFiles.forEach((file) => formData.append("FileAttachment", file));

    store.setFormData(formData);
    store.setRequestData({
      ...values,
      DateFiled: {
        DateFrom: DateTimeUtils.isoToDateDash(values.DateFiled.DateFrom!),
        DateTo: DateTimeUtils.isoToDateDash(values.DateFiled.DateTo!),
      },
    });
    store.setOpenDialog("");
    store.setOpenConfirmation(ModalNames.RequestConfirmation);
  };

  const handleClose = () => {
    if (form.isDirty()) {
      store.setOpenConfirmation(ModalNames.DiscardNew);
      return;
    }
    store.setOpenDialog("");
    form.clearErrors();
    store.clearFiles(FileName.New);

    store.setError("");
  };

  const onHandleSelectSchedule = (values: SchedulesItems[]) => {
    store.setSelectedScheduleRecord(values);

    if (values.length > 0) {
      const first = values[0];

      form.setFieldValue("Requested.Id", first.id);
      form.setFieldValue("Requested.Name", first.name);
    }

    store.setOpenSchedule(false);
  };

  const formId = "new-request-change-schedule";

  return (
    <Fragment>
      <Modal
        size="xl"
        opened={handleOpen}
        onClose={handleClose}
        centered
        header="New Request"
        formProps={{ id: formId, onSubmit: form.onSubmit(handleSubmit) }}
        footer={<ModalFooterButton handleClose={handleClose} formId={formId} />}>
        <ScrollArea h="65vh" type="never">
          <Stack className="w-full h-full">
            <ErrorNotification errors={store.error} />

            <ToastAlert
              form={FormName.NewRequest}
              dateFrom={form.values.DateFiled.DateFrom}
              dateTo={form.values.DateFiled.DateTo}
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
                code="schedule"
                label={placeholder.requestSchedule.label}
                placeholder={placeholder.requestSchedule.placeholder}
                value={selectedSchedule?.name ?? ""}
                {...form.getInputProps("Requested.Id")}
                key={form.key("Requested.Id")}
                error={typeof form.errors["Requested.Id"] === "string" ? form.errors["Requested.Id"] : undefined}
                onClickLookUp={() => store.setOpenSchedule(true)}
              />
            </FormGroup>

            <ScheduleField type={ScheduleType.TextInput} form={form} />

            <FormGroup>
              <CheckboxField
                label={placeholder.isRestDay.label}
                placeholder={placeholder.isRestDay.placeholder}
                disabled={!store.cosPeriod[0] || !store.cosPeriod[1]}
                checked={store.isRestDayChecked}
                onToggle={(nextChecked) => {
                  if (nextChecked) {
                    setPendingRestDay(true);
                    store.setOpenConfirmation(ModalNames.RestDayNew);
                    return;
                  }

                  setPendingRestDay(false);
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
              placeholder={placeholder.reason.placeholder}
              name={placeholder.reason.name}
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
              multiple
              maxFiles={10}
              lz="md"
              value={newFiles}
              errors={form.errors.FileAttachment}
              {...form.getInputProps("FileAttachment")}
              setFieldError={(msg) => form.setFieldError("FileAttachment", msg)}
              clearFieldError={() => form.clearFieldError("FileAttachment")}
              onChange={(fileList) => {
                if (fileList.length > 0) {
                  store.setFiles(FileName.New, fileList);
                  form.setFieldValue("FileAttachment", fileList);
                  form.clearFieldError("FileAttachment");
                } else {
                  store.setFiles(FileName.New, []);
                  form.setFieldValue("FileAttachment", undefined);
                }
              }}
            />

            <ScheduleListModal
              onSelect={onHandleSelectSchedule}
              selectedRecords={store.selectedScheduleRecord}
              setSelectedRecords={store.setSelectedScheduleRecord!}
            />

            <RestDay
              opened={store.openConfirmation === ModalNames.RestDayNew}
              onClose={() => {
                setPendingRestDay(null);
                store.setOpenConfirmation("");
              }}
              onConfirm={() => {
                if (pendingRestDay) {
                  store.setIsRestDayChecked(true);
                  form.setFieldValue("Requested.IsRestDay", true);
                  store.setRequestData({
                    ...store.requestData,
                    Requested: { ...store.requestData.Requested, IsRestDay: true },
                  });
                }

                setPendingRestDay(null);
              }}
              onCancel={() => {
                setPendingRestDay(null);
                store.setOpenConfirmation(ModalNames.Empty);
              }}
            />
          </Stack>
        </ScrollArea>
      </Modal>
    </Fragment>
  );
}
