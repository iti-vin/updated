import { useCTOStore } from "@/modules/menu/CompensatoryTimeOff/store";
import { Flex, Group, ModalProps, Stack, Text } from "@mantine/core";
import { useLeaveOptions, useProfileQuery } from "@shared/api/lookups";
import { LeaveOption } from "@shared/api/lookups/leave";
import {
  DateRangePickerInput,
  FileAttachment,
  FormGroup,
  Modal,
  Select,
  TextArea,
  TextInput,
} from "@shared/components";
import { DateTimeUtils, MonthDateSameDay } from "@shared/utils/DateTimeUtils";
import { IconCalendarClock } from "@tabler/icons-react";
import { useGlobalStore } from "@shared/store";
import { useFilingOnBehalfForm } from "@shared/hooks/useForm/CTO";
import { useState } from "react";
import EmployeeList from "@shared/modules/EmployeeList";
import { Employee } from "@shared/api/lookups/employee";
import { CTOServices } from "../../../services/api";
import { useQuery } from "@tanstack/react-query";
import { ModalNames } from "@shared/assets/enums/Modal";
import ModalFooterButton from "@shared/ui/modals/footer";
import ErrorNotification from "@shared/components/error-toast";
import { useSetTimer } from "@shared/utils/SetTimer";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { FieldType } from "@shared/components/input-fields/text-input";
import { handleFormatName } from "@shared/utils/sharedUtils";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { calculateCredits } from "@shared/hooks/useCount";
import ViewingCredits from "../dialog/ViewingCredits/index";
import { handleTotalCreditsBalance } from "../../../utils/totalCreditsBalance";
import { buildOffsetData } from "../../../utils/buildOffSetData";
import { useCTOContext } from "../../../context";
import { queryClient } from "@/services/client";

type FilingOnBehalForm = ReturnType<typeof useFilingOnBehalfForm>;

interface FileOnBehalfI extends ModalProps {
  fileOnBehalfForm: FilingOnBehalForm;
}

export default function NewFilings({ opened, fileOnBehalfForm }: FileOnBehalfI) {
  const {
    files,
    setFiles,
    setOpenConfirmation,
    setOpenDialog,
    setRequestData,
    requestData,
    setFormData,
    error,
    setError,
    twoDate,
    setTwoDate,
    employee,
    setEmployee,
    selectedEmployee,
    setSelectedEmployee,
  } = useCTOStore();
  const { setOpenEmployeeList } = useGlobalStore();
  const { cutoff } = useCTOContext();

  const { data: leaveOptions } = useLeaveOptions();
  useSetTimer(() => setError(""), opened);

  const [openOffCredits, setOpenOffCredits] = useState(false);
  const [executionTime, setExecutionTime] = useState<string>("0.000");

  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  const { data, isFetching, refetch } = useQuery({
    queryKey: ["cto_credits_by_id", employee.id],
    queryFn: async () => {
      const result = await CTOServices.getCTOCreditsById(employee.id, { SortyBy: "dateExpiry" });
      return result;
    },
    enabled: employee.id !== 0,
  });

  let creditNeed = Number(
    calculateCredits([twoDate[0], twoDate[1]], Number(fileOnBehalfForm.getValues().LeaveOption.Amount))
  );

  const handleClose = () => {
    if (fileOnBehalfForm.isDirty()) setOpenConfirmation(ModalNames.DiscardConfirmation);
    else setOpenDialog(ModalNames.Empty);

    setError("");
  };

  const { data: creditsByID } = useQuery({
    queryKey: ["all_cto_credits_by_id", employee.id],
    queryFn: async () => {
      const startTime = performance.now();
      const result = await CTOServices.getCTOCreditsById(employee.id, { SortyBy: "dateExpiry", Page: 0 });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return result;
    },
    enabled: employee.id !== 0,
  });

  const onHandleSelect = (values: Employee[]) => {
    setEmployee({ id: values[0].id, name: values[0].name });
    setOpenEmployeeList(false);
    fileOnBehalfForm.setValues({ ForEmployeeId: values[0].id });
    queryClient.invalidateQueries({ queryKey: ["all_cto_credits_by_id"] });
    queryClient.invalidateQueries({ queryKey: ["cto_credits_by_id"] });
  };
  const totalCredits = handleTotalCreditsBalance(creditsByID!);
  const offsetData = buildOffsetData(creditsByID?.items, creditNeed);

  const handleCreate = (values: typeof fileOnBehalfForm.values) => {
    const formData = new FormData();
    setOpenDialog(ModalNames.Empty);

    const dateToHistory = MonthDateSameDay(
      fileOnBehalfForm.getValues().DateFiled.DateFrom!,
      fileOnBehalfForm.getValues().DateFiled.DateTo!
    );

    const generateEditLog = generateHistoryItem(
      values.Reason,
      formatName,
      "FileOnBehalf",
      dateToHistory,
      employee.name
    );
    const editLog = appendHistoryItem(null, generateEditLog);
    appendFormData(formData, {
      ...values,
      DateFiled: {
        DateFrom: DateTimeUtils.isoToDateDash(values.DateFiled.DateFrom!),
        DateTo: DateTimeUtils.isoToDateDash(values.DateFiled.DateTo!),
      },
      Offsets: offsetData,
      EditLog: editLog,
    });
    files["onBehalf"].forEach((file) => formData.append("FileAttachment", file));
    setFormData(formData);
    setRequestData({
      ...values,
      DateFiled: {
        DateFrom: DateTimeUtils.isoToDateDash(values.DateFiled.DateFrom!),
        DateTo: DateTimeUtils.isoToDateDash(values.DateFiled.DateTo!),
      },
    });
    setOpenConfirmation(ModalNames.OnBehalf);
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      header="File On Behalf"
      formProps={{ id: "onbehalf-cto", onSubmit: fileOnBehalfForm.onSubmit(handleCreate) }}
      footer={<ModalFooterButton formId="onbehalf-cto" handleClose={handleClose} />}>
      <Stack className="w-full h-full">
        <ErrorNotification errors={error} />
        <TextInput
          withAsterisk
          label="Employee Name"
          placeholder="Select employee name"
          value={employee.name}
          type={FieldType.LookUp}
          onClickLookUp={() => {
            setOpenEmployeeList(true);
            setSelectedEmployee([{ id: employee.id, name: employee.name }]);
          }}
          error={String(
            fileOnBehalfForm.errors.ForEmployeeId === undefined ? "" : fileOnBehalfForm.errors.ForEmployeeId
          )}
        />

        {/* Employee List Table */}
        <EmployeeList
          onSelect={onHandleSelect}
          selectedRecords={selectedEmployee}
          setSelectedRecords={setSelectedEmployee}
        />

        <Flex
          className="w-full bg-[#559cda] py-2 rounded-lg flex flex-row justify-center items-center gap-2 cursor-pointer"
          onClick={() => {
            setOpenOffCredits(true);
            refetch();
          }}>
          <IconCalendarClock color="white" />
          <Text className="text-center text-white text-md font-medium">Total Credits:{totalCredits.toFixed(2)}</Text>
        </Flex>

        {/* Offset Credits Table */}
        <ViewingCredits
          opened={openOffCredits}
          onClose={() => setOpenOffCredits(false)}
          data={data!}
          isFetching={isFetching}
          executionTime={executionTime}
        />

        <Group>
          <DateRangePickerInput
            fl="Leave Period"
            fp="Start date"
            sp="End date"
            direction="row"
            dateValue={twoDate}
            addAsterisk
            numberOfMonths={1}
            minDate={DateTimeUtils.isoToDateDash(String(cutoff?.dateRange?.dateFrom))}
            setDateValue={(date) => {
              setTwoDate(date);
              fileOnBehalfForm.setValues({
                DateFiled: { DateFrom: date[0], DateTo: date[1] },
              });
              fileOnBehalfForm.clearFieldError(["DateFiled.DateFrom"]);
              fileOnBehalfForm.clearFieldError(["DateFiled.DateTo"]);
            }}
            dateErrors={{
              DateFrom: fileOnBehalfForm.errors["DateFiled.DateFrom"],
              DateTo: fileOnBehalfForm.errors["DateFiled.DateTo"],
            }}
            classNames={{ input: "poppins" }}
            size="md"
            className="w-full"
            styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
          />
        </Group>

        <FormGroup>
          <Select
            withAsterisk
            label="Leave Option"
            placeholder="Select leave option"
            defaultValue={String(requestData?.LeaveOption?.Id)}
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
                fileOnBehalfForm.setFieldValue("LeaveOption.Id", Number(selected.id));
                fileOnBehalfForm.setFieldValue("LeaveOption.Name", selected.name);
                fileOnBehalfForm.setFieldValue("LeaveOption.Type", selected.code);
                fileOnBehalfForm.setFieldValue("LeaveOption.Amount", selected.amount);
              }
              fileOnBehalfForm.clearFieldError(["LeaveOption"]);
            }}
            error={String(fileOnBehalfForm.errors.LeaveOption === undefined ? "" : fileOnBehalfForm.errors.LeaveOption)}
          />
          <TextInput
            maxLength={14}
            code="cto"
            label="Reference No."
            placeholder="Enter reference no."
            {...fileOnBehalfForm.getInputProps("ReferenceNo")}
            key={fileOnBehalfForm.key("ReferenceNo")}
          />
        </FormGroup>
        <TextArea
          label="Reason"
          placeholder="Enter reason"
          withAsterisk
          className="w-full"
          classNames={{ input: "poppins" }}
          styles={{
            label: { fontSize: "16px", color: "#6d6d6d" },
          }}
          {...fileOnBehalfForm.getInputProps("Reason")}
          key={fileOnBehalfForm.key("Reason")}
        />
        <FileAttachment
          required
          label="Attachment"
          multiple={true}
          maxFiles={10}
          lz="md"
          value={files["onBehalf"]}
          setFieldError={(msg) => fileOnBehalfForm.setFieldError("FileAttachment", msg)}
          clearFieldError={() => fileOnBehalfForm.clearFieldError("FileAttachment")}
          onChange={(fileList) => {
            if (fileList.length > 0) {
              setFiles("onBehalf", fileList);
              fileOnBehalfForm.setFieldValue("FileAttachment", fileList);
              return;
            }
            setFiles("onBehalf", []);
            fileOnBehalfForm.setFieldValue("FileAttachment", undefined);
          }}
          errors={fileOnBehalfForm.errors.FileAttachment!}
        />
      </Stack>
    </Modal>
  );
}
