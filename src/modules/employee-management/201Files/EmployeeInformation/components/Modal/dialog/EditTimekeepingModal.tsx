import { Checkbox, ScrollArea, Stack } from "@mantine/core";
import { FormGroup, Modal, TextInput } from "@shared/components";
import ModalFooterButton from "@shared/ui/modals/footer";
import { Table } from "@shared/components/user-details/ui/Table";
import { SchedulePayloadItem, useEditERTimekeepingForm } from "@shared/hooks/useForm/ERTimekeeping";
import { DiscardConfirmation, DiscardName } from "../confirmation/DiscardConfirmation";
import { placeholder } from "shared/assets/data/placeholder.json";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { FieldType } from "@shared/components/input-fields/text-input";
import ScheduleListModal from "@/modules/menu/ChangeSchedule/components/Modal/dialog/ScheduleListModal";
import { SchedulesItems } from "@/modules/menu/ChangeSchedule/assets/Types";
import { useChangeOfScheduleStore } from "@/modules/menu/ChangeSchedule/store";
import { useEffect, useState } from "react";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { useFiles201Store } from "../../../store";
import { EMProfileByIdResponse } from "../../../models/response/emProfileById.types";
import { useEMProfileByIdQuery } from "../../../queries";
import ErrorNotification from "@shared/components/error-toast";

type FormProps = ReturnType<typeof useEditERTimekeepingForm>;

interface Props {
  form: FormProps;
  items: EMProfileByIdResponse;
}

export function EditTimekeepingModal({ form, items }: Props) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const [selectedByIndex, setSelectedByIndex] = useState<Record<number, SchedulesItems[]>>({});

  const store = useFiles201Store();
  const { setOpenSchedule } = useChangeOfScheduleStore();

  const onHandleSelectSchedule = (values: SchedulesItems[]) => {
    if (activeIndex === null || values.length === 0) return;

    const selected = values[0];

    setSelectedByIndex((prev) => ({ ...prev, [activeIndex]: [selected] }));

    form.setFieldValue(`schedules.${activeIndex}.schedule`, { id: selected.id, name: selected.name });
    form.setFieldValue(`schedules.${activeIndex}.shiftType`, {
      id: selected.shiftType.id,
      name: selected.shiftType.name,
    });
    form.setFieldValue(`schedules.${activeIndex}.shiftHours`, selected.shiftHours);
    form.setFieldValue(`schedules.${activeIndex}.timeIn`, selected.timeIn);
    form.setFieldValue(`schedules.${activeIndex}.timeOut`, selected.timeOut);
    form.setFieldValue(`schedules.${activeIndex}.breakIn`, selected.breakIn);
    form.setFieldValue(`schedules.${activeIndex}.breakOut`, selected.breakOut);
    form.setFieldValue(`schedules.${activeIndex}.isRestDay`, selected.isRestDay);

    setActiveIndex(null);
    setOpenSchedule(false);
  };

  const timekeepingItems = items?.recordInformation?.timekeepingInformation?.scheduleInformation;

  const { data: profileData } = useEMProfileByIdQuery(store.selectedEmployeeId!);

  useEffect(() => {
    if (!store.isOpenEditTimekeeping || !store.selectedEmployeeId || !profileData) return;

    const scheduleInfo = profileData.recordInformation.timekeepingInformation?.scheduleInformation;
    if (!scheduleInfo) return;

    const mapped: SchedulePayloadItem[] = scheduleInfo.map((item) => ({
      dayOfWeek: item.dayOfWeek,
      day: item.day,
      schedule: { id: item.schedule.id, name: item.schedule.name },
      shiftType: { id: item.schedule.shiftType.id, name: item.schedule.shiftType.name },
      shiftHours: item.schedule.shiftHours,
      timeIn: item.schedule.timeIn,
      timeOut: item.schedule.timeOut,
      breakIn: item.schedule.breakIn,
      breakOut: item.schedule.breakOut,
      isRestDay: item.schedule.isRestDay,
    }));

    form.setValues({ schedules: mapped });

    const initialSelections: Record<number, SchedulesItems[]> = {};
    scheduleInfo.forEach((item, index) => {
      initialSelections[index] = [
        {
          id: item.schedule.id,
          name: item.schedule.name,
          code: item.schedule.code ?? "",
          guid: "",
          description: "",
          shiftType: item.schedule.shiftType,
          shiftHours: item.schedule.shiftHours,
          timeIn: item.schedule.timeIn,
          timeOut: item.schedule.timeOut,
          breakIn: item.schedule.breakIn,
          breakOut: item.schedule.breakOut,
          isRestDay: item.schedule.isRestDay,
        },
      ];
    });
    setSelectedByIndex(initialSelections);
  }, [store.isOpenEditTimekeeping, store.selectedEmployeeId, timekeepingItems, profileData]);

  if (!timekeepingItems) return null;

  const formId = "update-timekeeping";

  const handleClose = () => {
    if (form.isDirty()) {
      store.setDiscardConfirmation(DiscardName.Timekeeping);
      return;
    }
    store.setEditTimekeeping(false);
  };

  const handleSubmit = () => {
    const { schedules } = form.values;

    const payload: SchedulePayloadItem[] = schedules.map((item) => ({
      dayOfWeek: item.dayOfWeek ?? 0,
      day: item.day,
      schedule: { id: item.schedule.id, name: item.schedule.name },
      shiftType: { id: item.shiftType.id, name: item.shiftType.name },
      shiftHours: item.shiftHours ?? 0,
      timeIn: item.timeIn,
      timeOut: item.timeOut,
      breakIn: item.breakIn,
      breakOut: item.breakOut,
      isRestDay: item.isRestDay,
    }));

    const formData = new FormData();
    appendFormData(formData, { schedules: payload });

    store.setRequestedTimekeepingData(payload);
    store.setFormData(formData);
    store.setEditTimekeeping(false);
    store.setUpdateTimekeeping(true);
  };

  const scheduleValues = form.values.schedules;

  return (
    <Modal
      opened={store.isOpenEditTimekeeping}
      onClose={handleClose}
      header="Edit Timekeeping Information"
      formProps={{ id: formId, onSubmit: form.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton formId={formId} labelSubmit="Update" handleClose={handleClose} />}>
      <ScrollArea h={650} styles={{ scrollbar: { display: "block" } }}>
        <Stack className="w-full h-full">
          <ErrorNotification errors={store.error} />
          <FormGroup>
            <TextInput
              label={placeholder.setupLevel.label}
              placeholder={placeholder.setupLevel.placeholder}
              {...form.getInputProps("setupLevel")}
              key={form.key("setupLevel")}
              type={FieldType.LookUp}
              onClickLookUp={() => {}}
              value={""}
            />
            <TextInput
              label={placeholder.timeOption.label}
              placeholder={placeholder.timeOption.placeholder}
              {...form.getInputProps("timeOption")}
              key={form.key("timeOption")}
              type={FieldType.LookUp}
              onClickLookUp={() => {}}
              value={""}
            />
          </FormGroup>

          <FormGroup>
            <TextInput
              label={placeholder.gracePeriod.label}
              placeholder={placeholder.gracePeriod.placeholder}
              {...form.getInputProps("gracePeriod")}
              key={form.key("gracePeriod")}
              type={FieldType.LookUp}
              onClickLookUp={() => {}}
              value={""}
            />
            <TextInput
              label={placeholder.minutes.label}
              placeholder={placeholder.minutes.placeholder}
              {...form.getInputProps("minutes")}
              key={form.key("minutes")}
              type={FieldType.LookUp}
              onClickLookUp={() => {}}
              value={""}
            />
          </FormGroup>

          <Table
            variant="form"
            records={timekeepingItems}
            columns={[
              { accessor: "day", title: "Days of the Week" },
              {
                accessor: "schedule.id",
                title: placeholder.schedule.label,
                render: (row, index) => {
                  const value = scheduleValues[index]?.schedule?.name ?? row.schedule.name;
                  return (
                    <TextInput
                      type={FieldType.LookUp}
                      placeholder={placeholder.requestSchedule.placeholder}
                      value={value}
                      onClickLookUp={() => {
                        setActiveIndex(index);
                        setOpenSchedule(true);
                      }}
                    />
                  );
                },
              },
              {
                accessor: "schedule.shiftType.name",
                title: placeholder.shiftType.label,
                render: (row, index) => scheduleValues[index]?.shiftType?.name ?? row.schedule.shiftType.name,
              },
              {
                accessor: "schedule.timeIn",
                title: placeholder.timeIn.label,
                render: (row, index) => {
                  const time = scheduleValues[index]?.timeIn ?? row.schedule.timeIn;
                  return DateTimeUtils.isoToTimeSecondToPMAM(time);
                },
              },
              {
                accessor: "schedule.timeOut",
                title: placeholder.timeOut.label,
                render: (row, index) => {
                  const time = scheduleValues[index]?.timeOut ?? row.schedule.timeOut;
                  return DateTimeUtils.isoToTimeSecondToPMAM(time);
                },
              },
              {
                accessor: "schedule.breakIn",
                title: placeholder.breakIn.label,
                render: (row, index) => {
                  const time = scheduleValues[index]?.breakIn ?? row.schedule.breakIn;
                  return DateTimeUtils.isoToTimeSecondToPMAM(time);
                },
              },
              {
                accessor: "schedule.breakOut",
                title: placeholder.breakOut.label,
                render: (row, index) => {
                  const time = scheduleValues[index]?.breakOut ?? row.schedule.breakOut;
                  return DateTimeUtils.isoToTimeSecondToPMAM(time);
                },
              },
              {
                accessor: "isRestDay",
                title: placeholder.isRestDay.label,
                render: (row, index) => (
                  <Checkbox
                    checked={scheduleValues[index]?.isRestDay ?? row.schedule.isRestDay}
                    onChange={(e) => form.setFieldValue(`schedules.${index}.isRestDay`, e.currentTarget.checked)}
                  />
                ),
              },
            ]}
          />

          <ScheduleListModal
            onSelect={onHandleSelectSchedule}
            selectedRecords={activeIndex !== null ? (selectedByIndex[activeIndex] ?? []) : []}
            setSelectedRecords={(records) => {
              if (activeIndex !== null) {
                setSelectedByIndex((prev) => ({ ...prev, [activeIndex]: records }));
              }
            }}
          />
        </Stack>
      </ScrollArea>

      <DiscardConfirmation
        opened={store.isOpenDiscardConfirmation === DiscardName.Timekeeping}
        onHandleDiscard={() => {
          form.reset();
          store.setDiscardConfirmation("");
          store.setEditTimekeeping(false);
          store.setViewRecord(true);
        }}
      />
    </Modal>
  );
}
