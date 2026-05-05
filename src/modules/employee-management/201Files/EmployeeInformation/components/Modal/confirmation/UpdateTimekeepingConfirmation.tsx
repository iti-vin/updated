import { useEditERTimekeepingForm } from "@shared/hooks/useForm/ERTimekeeping";
import { useFiles201Store } from "../../../store";
import { AlertName } from "../alert/SuccessAlert";
import { queryClient } from "@/services/client";
import { useERTimekeepingMutation } from "../../../api/mutation";
import Confirmation from "@shared/ui/modals/confirmation";
import { Checkbox, ScrollArea } from "@mantine/core";
import { Table } from "@/modules/user/Profile/components/ui/Table";
import { placeholder } from "shared/assets/data/placeholder.json";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { EMQueryName } from "../../../queries";
import { EMProfileByIdResponse } from "../../../models/response/emProfileById.types";

type FormProps = ReturnType<typeof useEditERTimekeepingForm>;

interface Props {
  form: FormProps;
  items: EMProfileByIdResponse;
}

export function UpdateTimekeepingConfirmation({ form, items }: Props) {
  const store = useFiles201Store();

  const timekeepingItems = items?.recordInformation?.timekeepingInformation?.scheduleInformation;

  const handleBack = () => {
    store.setUpdateTimekeeping(false);
    store.setEditTimekeeping(true);
  };

  const handleSubmit = () => {
    store.setUpdateTimekeeping(false);
    store.setSuccessAlert(AlertName.Timekeeping);
    queryClient.invalidateQueries({ queryKey: [EMQueryName.ERProfileById, store.selectedEmployeeId] });
    store.setRequestedTimekeepingData([]);
    form.reset();
    store.setError("");
  };

  const { mutate: updateTimekeeping, isPending } = useERTimekeepingMutation({
    id: store.selectedEmployeeId!,
    formData: store.formData,
    onSuccess: handleSubmit,
  });

  return (
    <Confirmation
      size="xl"
      opened={store.isOpenUpdateTimekeeping}
      onClose={handleBack}
      isLoading={isPending}
      variant="warning"
      title="Update Information?"
      yes={{ onClick: updateTimekeeping, title: "Submit" }}
      no={{ onClick: handleBack, title: "Keep Editing" }}>
      <ScrollArea h={500} styles={{ scrollbar: { display: "block" } }}>
        <Table
          noRecordsText="No other information found"
          records={timekeepingItems}
          columns={[
            { accessor: "day", title: placeholder.weekDays.label },
            {
              accessor: "schedule.id",
              title: placeholder.schedule.label,
              render: (row) => {
                const entry = form.values.schedules.find((v) => v.day === row.day);
                return entry?.schedule?.name || row.schedule.name;
              },
            },
            {
              accessor: "schedule.shiftType.name",
              title: placeholder.shiftType.label,
              render: (row) => {
                const entry = form.values.schedules.find((v) => v.day === row.day);
                return entry?.shiftType?.name || row.schedule.shiftType.name;
              },
            },
            {
              accessor: "schedule.timeIn",
              title: placeholder.timeIn.label,
              render: (row) => {
                const entry = form.values.schedules.find((v) => v.day === row.day);
                const time = entry?.timeIn || row.schedule.timeIn;
                return DateTimeUtils.isoToTimeSecondToPMAM(time);
              },
            },
            {
              accessor: "schedule.timeOut",
              title: placeholder.timeOut.label,
              render: (row) => {
                const entry = form.values.schedules.find((v) => v.day === row.day);
                const time = entry?.timeOut || row.schedule.timeOut;
                return DateTimeUtils.isoToTimeSecondToPMAM(time);
              },
            },
            {
              accessor: "schedule.breakIn",
              title: placeholder.breakIn.label,
              render: (row) => {
                const entry = form.values.schedules.find((v) => v.day === row.day);
                const time = entry?.breakIn || row.schedule.breakIn;
                return DateTimeUtils.isoToTimeSecondToPMAM(time);
              },
            },
            {
              accessor: "schedule.breakOut",
              title: placeholder.breakOut.label,
              render: (row) => {
                const entry = form.values.schedules.find((v) => v.day === row.day);
                const time = entry?.breakOut || row.schedule.breakOut;
                return DateTimeUtils.isoToTimeSecondToPMAM(time);
              },
            },
            {
              accessor: "isRestDay",
              title: placeholder.isRestDay.label,
              render: (row) => {
                const entry = form.values.schedules.find((v) => v.day === row.day);
                const isRestDay = entry?.isRestDay ?? row.schedule.isRestDay;
                return <Checkbox checked={isRestDay} />;
              },
            },
          ]}
        />
      </ScrollArea>
    </Confirmation>
  );
}
