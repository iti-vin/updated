/**
 * @version    HRDOffsetNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */
import { Fragment, useState } from "react";
import { Flex, Group, Stack, Text } from "@mantine/core";
import { IconCalendarClock } from "@tabler/icons-react";
import {
  Modal,
  Select,
  DateRangePickerInput,
  TextArea,
  FileAttachment,
  TextInput,
  FormGroup,
} from "@shared/components";
import { DateTimeUtils, MonthDateSameDay } from "@shared/utils/DateTimeUtils";
import { useLeaveOptions, useProfileQuery } from "@shared/api/lookups";
import { LeaveOption } from "@shared/api/lookups/leave";
import { useNewRequestCTOForm } from "@shared/hooks/useForm/CTO";
import { useQuery } from "@tanstack/react-query";
import { ModalNames } from "@shared/assets/enums/Modal";
import ErrorNotification from "@shared/components/error-toast";
import { useSetTimer } from "@shared/utils/SetTimer";
import ModalFooterButton from "@shared/ui/modals/footer";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { handleFormatName } from "@shared/utils/sharedUtils";
import ViewingCredit from "@/modules/menu/CompensatoryTimeOff/components/Modal/dialog/ViewingCredits/index";
import { calculateCredits } from "@shared/hooks/useCount";
import { useCTOStore } from "@/modules/menu/CompensatoryTimeOff/store";
import { useDashboardContext } from "../../../context";
import { CTOServices } from "@/modules/menu/CompensatoryTimeOff/services/api";
import { handleTotalCreditsBalance } from "@/modules/menu/CompensatoryTimeOff/utils/totalCreditsBalance";
import { buildOffsetData } from "@/modules/menu/CompensatoryTimeOff/utils/buildOffSetData";
import { useDashboardStore } from "../../../store";

type NewRequestFormValues = ReturnType<typeof useNewRequestCTOForm>;

interface NewRequestI {
  newForm: NewRequestFormValues;
}

export function NewCTOModal({ newForm }: NewRequestI) {
  // Stores
  const { files, twoDate, setTwoDate, setRequestData, setFormData, setFiles, lookUpPage, lookUpPageSize } =
    useCTOStore();

  const store = useDashboardStore();
  const { cutoff } = useDashboardContext();
  const now = Date.now();

  const { data: profile } = useProfileQuery();
  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  // States
  const [openOffCredits, setOpenOffCredits] = useState(false);
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const opened = store.openDialog === ModalNames.NewCTO;

  // Function for Set Timer
  useSetTimer(() => store.setError(""), opened);
  // Function for Count Days

  // Leave Lookups
  const { data: leaveOptions } = useLeaveOptions();

  // Data Fetching for CTO Credits sort by Date Expirt
  const { data, isFetching } = useQuery({
    queryKey: ["cto_credits", lookUpPage, lookUpPageSize],
    queryFn: async () => {
      const startTime = performance.now();
      const result = await CTOServices.getCTOCredits({
        SortyBy: "dateExpiry",
        Page: lookUpPage,
        PageSize: lookUpPageSize,
      });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
  });

  // Data Fetching to display the total credits
  const { data: CTOCreditsTotal } = useQuery({
    queryKey: ["all_cto_credits"],
    queryFn: async () => {
      const startTime = performance.now();
      const result = await CTOServices.getCTOCredits({ SortyBy: "dateExpiry", Page: 0 });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
  });

  const totalCredits = handleTotalCreditsBalance(CTOCreditsTotal!);

  const filterExpiredCredits = data?.items.filter((d) => {
    const expiry = d.filing.dateExpiry;
    return expiry ? new Date(expiry).getTime() >= now : false;
  });

  let creditNeed = Number(calculateCredits([twoDate[0], twoDate[1]], Number(newForm.getValues().LeaveOption.Amount)));

  const offsetData = buildOffsetData(filterExpiredCredits, creditNeed);

  const handleSubmit = (values: typeof newForm.values) => {
    const formData = new FormData();

    const dateToHistory = MonthDateSameDay(
      newForm.getValues().DateFiled.DateFrom!,
      newForm.getValues().DateFiled.DateTo!
    );

    const generateEditLog = generateHistoryItem(values.Reason, formatName, "New", dateToHistory);
    const editLog = appendHistoryItem(null, generateEditLog);
    // Form Data Append on Form for New Request
    appendFormData(formData, {
      ...values,
      Reason: values.Reason.trim(),
      ReferenceNo: values.ReferenceNo.trim(),
      DateFiled: {
        DateFrom: DateTimeUtils.isoToDateDash(values.DateFiled.DateFrom!),
        DateTo: DateTimeUtils.isoToDateDash(values.DateFiled.DateTo!),
      },
      Offsets: offsetData,
      EditLog: editLog,
    });
    // Attachment Append on Form
    files["new"].forEach((file) => formData.append("FileAttachment", file));
    setFormData(formData);
    // Request Date for Summary Request Details
    setRequestData({
      ...values,
      Reason: values.Reason.trim(),
      ReferenceNo: values.ReferenceNo.trim(),
      DateFiled: {
        DateFrom: DateTimeUtils.isoToDateDash(values.DateFiled.DateFrom!),
        DateTo: DateTimeUtils.isoToDateDash(values.DateFiled.DateTo!),
      },
      Offsets: offsetData,
    });
    // Trigger Function Close this Modal and Open Summary Request Modal
    store.setOpenDialog(ModalNames.Empty);
    store.setOpenConfirmation(ModalNames.NewCTO);
  };

  // Close Modal if the form was dirty it will show Discard Modal and if not dirty it will close the modal
  const handleClose = () => {
    if (newForm.isDirty()) {
      store.setOpenConfirmation(ModalNames.DiscardCTO);
      return;
    }
    store.setOpenDialog(ModalNames.Empty);
    store.setError("");
    newForm.reset();
  };

  return (
    <Fragment>
      <Modal
        opened={opened}
        onClose={handleClose}
        centered
        header="New Request"
        formProps={{ id: "new-request-cto", onSubmit: newForm.onSubmit(handleSubmit) }}
        footer={<ModalFooterButton formId="new-request-cto" handleClose={handleClose} />}>
        <Stack className="w-full h-full">
          <Group className="w-full">
            {/* Error Container */}
            <ErrorNotification errors={store.error} />
            {/* Total Credits for CTO */}
            <Flex
              className="w-full bg-[#559cda] py-2 rounded-lg flex flex-row justify-center items-center gap-2 cursor-pointer"
              onClick={() => setOpenOffCredits(true)}>
              <IconCalendarClock color="white" />
              <Text className="text-center text-white text-md font-medium">
                Total Credits: {totalCredits.toFixed(2)}
              </Text>
            </Flex>
            {/* Offset Credits Table */}

            <ViewingCredit
              opened={openOffCredits}
              onClose={() => setOpenOffCredits(false)}
              data={data!}
              isFetching={isFetching}
              executionTime={executionTime}
            />

            <DateRangePickerInput
              fl="Leave Period"
              direction="row"
              dateValue={twoDate}
              addAsterisk
              setDateValue={(date) => {
                setTwoDate(date);
                newForm.setFieldValue("DateFiled.DateFrom", date[0]);
                newForm.setFieldValue("DateFiled.DateTo", date[1]);
                newForm.clearFieldError(["DateFiled.DateFrom"]);
                newForm.clearFieldError(["DateFiled.DateTo"]);
              }}
              dateErrors={{
                DateFrom: newForm.errors["DateFiled.DateFrom"],
                DateTo: newForm.errors["DateFiled.DateTo"],
              }}
              numberOfMonths={1}
              minDate={DateTimeUtils.isoToDateDash(String(cutoff?.dateRange?.dateFrom))}
            />
            <FormGroup>
              <Select
                withAsterisk
                label="Leave Option"
                placeholder="Select leave option"
                value={String(newForm.values.LeaveOption.Id)}
                data={leaveOptions?.items
                  ?.slice()
                  .reverse()
                  .map((items: LeaveOption) => ({
                    value: String(items.id),
                    label: items.name,
                    amount: items.amount,
                  }))}
                onChange={(value) => {
                  if (!value) return;
                  const selected = leaveOptions?.items.find((option) => String(option.id) === value);
                  if (selected) {
                    newForm.setFieldValue("LeaveOption.Id", Number(selected.id));
                    newForm.setFieldValue("LeaveOption.Name", selected.name);
                    newForm.setFieldValue("LeaveOption.Type", selected.code);
                    newForm.setFieldValue("LeaveOption.Amount", selected.name === "Whole Day" ? 1 : 0.5);
                  }
                  newForm.clearFieldError(["LeaveOption"]);
                }}
                error={String(newForm.errors.LeaveOption === undefined ? "" : newForm.errors.LeaveOption)}
              />

              <TextInput
                code="cto"
                maxLength={14}
                label="Reference  No."
                placeholder="Enter reference no."
                {...newForm.getInputProps("ReferenceNo")}
                key={newForm.key("ReferenceNo")}
              />
            </FormGroup>
            {/* Text Area Field */}

            <TextArea
              withAsterisk
              size="sm"
              label="Reason"
              placeholder="Enter a reason"
              {...newForm.getInputProps("Reason")}
              key={newForm.key("Reason")}
            />
            <FileAttachment
              required
              label="Attachment"
              setFieldError={(msg) => newForm.setFieldError("FileAttachment", msg)}
              clearFieldError={() => newForm.clearFieldError("FileAttachment")}
              multiple={true}
              maxFiles={10}
              lz="md"
              value={files["new"]}
              onChange={(fileList) => {
                if (fileList.length > 0) {
                  setFiles("new", fileList);
                  newForm.setFieldValue("FileAttachment", fileList);
                  return;
                }
                setFiles("new", []);
                newForm.setFieldValue("FileAttachment", undefined);
              }}
              errors={newForm.errors.FileAttachment!}
            />
          </Group>
        </Stack>
      </Modal>
    </Fragment>
  );
}
