import { CalendarApi } from "@fullcalendar/core";
import FullCalendar from "@fullcalendar/react";
import { ModalProps, rem, Stack } from "@mantine/core";
import { useForm } from "@mantine/form";
import { DatePickerInput, Modal } from "@shared/components";
import ModalFooterButton from "@shared/ui/modals/footer";
import { useFetchPersonalCalendar } from "../hooks/usePersonalCalendar";
import { useCalendarStore } from "../store/store";
import { IconCalendar } from "@tabler/icons-react";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";

interface MonthYearProps extends ModalProps {
  calendarRef: React.RefObject<FullCalendar>;
}

export default function MonthYear({ calendarRef, opened, onClose }: MonthYearProps) {
  const { setDialog } = useCalendarStore();
  const { fetchCalendar } = useFetchPersonalCalendar();

  const filterForm = useForm({
    mode: "uncontrolled",
    initialValues: {
      date: "",
    },
  });

  const goToSpecificDate = (selectedYear: string) => {
    fetchCalendar(DateTimeUtils.getIsoDateFull(selectedYear));
    const api = calendarRef.current?.getApi() as CalendarApi;
    if (api) {
      api.gotoDate(`${selectedYear}`);
    }
  };

  const handleSubmit = (values: typeof filterForm.values) => {
    setDialog("");
    goToSpecificDate(values.date);
  };

  return (
    <Modal
      header="Select Calendar Filter"
      size="sm"
      opened={opened}
      onClose={onClose}
      formProps={{ id: "calendar", onSubmit: filterForm.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton formId="calendar" handleClose={onClose} />}>
      <Stack>
        <DatePickerInput
          required
          size="lg"
          label={"Select Filter"}
          placeholder={"Select specific date"}
          rightSection={<IconCalendar style={{ width: rem(18), height: rem(18) }} stroke={1.5} />}
          value={filterForm.values.date}
          setValue={(value) => {
            filterForm.setFieldValue("date", value!);
          }}
          key={filterForm.key("date")}
          {...filterForm.getInputProps("date")}
        />
      </Stack>
    </Modal>
  );
}
