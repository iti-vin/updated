/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Flex, SimpleGrid, Stack, Text } from "@mantine/core";
import ModalFooterButton from "@shared/ui/modals/footer";
import { Modal, TextArea, TextInput } from "@shared/components";
import { usePayrollProcessingStore } from "../store/main";
import { useGlobalStore } from "@shared/store";
import { FieldType } from "@shared/components/input-fields/text-input";
import TKProcessListModal from "@shared/modules/TKProcessListModal";
import { useTKProcessListStore } from "@shared/modules/store/TKProcessStore";
import { TKProcessListItems } from "@shared/api/lookups/tkProcessList";
import { CheckboxField } from "../others/CheckboxField";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { useState } from "react";
import { useNewRecordProcessPayrollForm } from "@shared/hooks/useForm/ProcessPayroll";
import ErrorNotification from "@shared/components/error-toast";
import { useSetTimer } from "@shared/utils/SetTimer";

type NewRecordFormValues = ReturnType<typeof useNewRecordProcessPayrollForm>;

interface NewRecordProps {
  newForm: NewRecordFormValues;
}

export default function PayrollProcessingNewRecord(props: NewRecordProps) {
  const [opened, _setOpened] = useState<boolean>(false);
  const {
    error,
    openNew,
    checkedLoan,
    checkedIncDeduct,
    checkedRetroPay,
    checkedLeaveConversion,
    checkedNthMonth,
    checkedServiceCharge,
    setCheckedLoan,
    setCheckedIncDeduct,
    setCheckedRetroPay,
    setCheckedLeaveConversion,
    setCheckedNthMonth,
    setCheckedServiceCharge,
    setOpenGenerate,
    setOpenNew,
    setOpenDiscard,
    setRequestedData,
    viewItems,
    setError,
  } = usePayrollProcessingStore();

  const { setOpenTKProcess } = useGlobalStore();

  const { selectedTKProcessListRecord, setSelectedTKProcessListRecord } = useTKProcessListStore();

  const [remarks, setRemarks] = useState("");

  const handleClose = () => {
    if (props.newForm.isDirty()) setOpenDiscard(true);
    return setOpenNew(false);
  };

  const onHandleSelect = (values: TKProcessListItems[]) => {
    setSelectedTKProcessListRecord(values);

    if (values.length > 0) {
      const selected = values[0];
      const timekeeping = props.newForm.values.timekeeping;

      props.newForm.setFieldValue("timekeeping", {
        ...timekeeping,
        id: selected.id,

        documentNo: selected.documentNo,
        companyId: viewItems.companyId,
        cutOff: {
          ...timekeeping?.cutOff,
          id: selected.cutOff.id,
          name: toTitleCase(selected.cutOff?.name),

          period: {
            ...selected.cutOff.period,
            name: selected.cutOff.period.name,
          },
          paymentFrequency: {
            ...selected.cutOff?.paymentFrequency,
            name: selected.cutOff?.paymentFrequency.name,
          },
          payrollGroup: {
            ...selected.payrollGroup,
            name: selected.payrollGroup.name,
          },
          datePayoutSchedule: DateTimeUtils.getIsoDateFullWord(selected.cutOff?.datePayoutSchedule),
        },
      });
    }
  };

  const handleSubmit = (values: typeof props.newForm.values) => {
    const payload = {
      ...values,

      name: values.name,
      remarks: remarks,
      timekeeping: {
        ...values.timekeeping,
        companyId: viewItems.companyId,
        name: values.name,
        cutOff: {
          ...values.timekeeping.cutOff,
          dateRange: {
            dateFrom: DateTimeUtils.isoToDateDefault(selectedTKProcessListRecord[0].cutOff.dateFrom),
            dateTo: DateTimeUtils.isoToDateDefault(selectedTKProcessListRecord[0].cutOff.dateTo),
          },
        },
      },
      payrollOption: {
        applyRetro: !!checkedRetroPay,
        applyLoan: !!checkedLoan,
        applyIncomeAndDeduction: !!checkedIncDeduct,
        applyLeaveConversion: !!checkedLeaveConversion,
        applyNthMonth: !!checkedNthMonth,
        applyServiceCharge: !!checkedServiceCharge,
      },
    };

    setRequestedData(payload);

    setOpenNew(false);
    setOpenGenerate(true);
  };

  useSetTimer(() => setError(""), opened);

  return (
    <Modal
      size="lg"
      centered
      opened={openNew}
      onClose={handleClose}
      header="New Payroll Processing"
      formProps={{ onSubmit: props.newForm.onSubmit(handleSubmit), id: "new-payroll-processing" }}
      footer={<ModalFooterButton handleClose={handleClose} labelSubmit="Generate" formId="new-payroll-processing" />}>
      <Stack>
        <ErrorNotification errors={error} />
        <Flex gap={12}>
          <TextInput
            withAsterisk
            label="TK Process"
            placeholder="Select TK process"
            type={FieldType.LookUp}
            onClickLookUp={() => setOpenTKProcess(true)}
            key={props.newForm.key("cutOff.period.name")}
            {...props.newForm.getInputProps("timekeeping.documentNo")}
          />

          <TextInput
            isDisabled
            label="Coverage Dates"
            placeholder="Select coverage dates"
            key={props.newForm.key("timekeeping.cutOff.name")}
            {...props.newForm.getInputProps("timekeeping.cutOff.name")}
          />
        </Flex>
        <TextInput
          label="Payroll Process Name"
          placeholder="Enter payroll process name"
          {...props.newForm.getInputProps("name")}
        />
        <Flex gap={12}>
          <TextInput
            isDisabled
            label="Payment Frequency"
            placeholder="Select payment frequency"
            key={props.newForm.key("timekeeping.cutOff.paymentFrequency.name")}
            {...props.newForm.getInputProps("timekeeping.cutOff.paymentFrequency.name")}
          />
          <TextInput
            label="Payroll Period"
            placeholder="Select payroll period"
            isDisabled
            key={props.newForm.key("timekeeping.cutOff.period.name")}
            {...props.newForm.getInputProps("timekeeping.cutOff.period.name")}
          />
        </Flex>
        <Flex gap={12}>
          <TextInput
            isDisabled
            label="Payroll Group"
            placeholder="Select payroll group"
            key={props.newForm.key("timekeeping.cutOff.payrollGroup.name")}
            {...props.newForm.getInputProps("timekeeping.cutOff.payrollGroup.name")}
          />
          <TextInput
            isDisabled
            label="Pay Date"
            placeholder="Select pay date"
            key={props.newForm.key("timekeeping.cutOff.datePayoutSchedule")}
            {...props.newForm.getInputProps("timekeeping.cutOff.datePayoutSchedule")}
          />
        </Flex>

        <TextArea
          label="Remarks"
          placeholder="Enter remarks"
          value={remarks}
          onChange={(value) => setRemarks(value.currentTarget.value)}
        />
        <Stack gap={2}>
          <Text children="Payroll Options" className="text-[var(--dark-gray)]" />
          <SimpleGrid className="gap-3 grid-cols-1 2xl:grid-cols-2">
            <CheckboxField
              label="Retro Pay"
              checked={checkedRetroPay}
              onToggle={() => setCheckedRetroPay(!checkedRetroPay)}
            />
            <CheckboxField label="Loan" checked={checkedLoan} onToggle={() => setCheckedLoan(!checkedLoan)} />
            <CheckboxField
              label="Income and Deduction"
              checked={checkedIncDeduct}
              onToggle={() => setCheckedIncDeduct(!checkedIncDeduct)}
            />
            <CheckboxField
              label="Leave Conversion"
              checked={checkedLeaveConversion}
              onToggle={() => setCheckedLeaveConversion(!checkedLeaveConversion)}
            />
            <CheckboxField
              label="13th Month"
              checked={checkedNthMonth}
              onToggle={() => setCheckedNthMonth(!checkedNthMonth)}
            />
            <CheckboxField
              label="Service Charge"
              checked={checkedServiceCharge}
              onToggle={() => setCheckedServiceCharge(!checkedServiceCharge)}
            />
          </SimpleGrid>
        </Stack>
      </Stack>
      <TKProcessListModal
        onSelect={onHandleSelect}
        selectedRecords={selectedTKProcessListRecord}
        setSelectedRecords={setSelectedTKProcessListRecord!}
      />
    </Modal>
  );
}
