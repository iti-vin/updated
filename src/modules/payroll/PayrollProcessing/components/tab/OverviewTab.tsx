import { Container } from "@shared/components/container";
import { InputFieldType, TextField } from "@shared/components/text-field";
import { Flex, Stack, Text } from "@mantine/core";
import ErrorNotification from "@shared/components/error-toast";
import { usePayrollProcessingStore } from "../store/main";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { StatusName } from "@shared/assets/enums/Modal";
import { FieldType } from "@shared/components/input-fields/text-input";
import { TKProcessListItems } from "@shared/api/lookups/tkProcessList";
import { useTKProcessListStore } from "@shared/modules/store/TKProcessStore";
import TKProcessListModal from "@shared/modules/TKProcessListModal";
import { useGlobalStore } from "@shared/store";

export function OverviewTab() {
  const {
    singleItem,
    error,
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
  } = usePayrollProcessingStore();

  const payrollOption = singleItem.payrollOption;
  const isPosted = singleItem.isPosted === true;
  const datePosted = isPosted ? DateTimeUtils.getIsoDateFullWord(singleItem.datePosted) : "";
  const isCancelledStatus = singleItem.filingStatus.name === StatusName.Cancelled;
  const isRegenerateStatus = singleItem.filingStatus.name === StatusName.Regenerate;
  const isDisabled = isCancelledStatus || (isPosted && !isRegenerateStatus);
  const editableProps = { isDisabled };

  const { selectedTKProcessListRecord, setSelectedTKProcessListRecord } = useTKProcessListStore();

  const { setOpenTKProcess } = useGlobalStore();

  const onHandleSelect = (values: TKProcessListItems[]) => {
    setSelectedTKProcessListRecord(values);
    if (values.length > 0) {
      // const selected = values[0];
      // if (!selected) return;
      // const _tkProcess = {
      //   ...selected,
      // };
      // setSelectedTKProcessListRecord({ tkProcess });
    }
  };

  return (
    <Flex className="gap-6 flex-col 2xl:flex-row 2xl:h-[112vh] overflow-hidden">
      <ErrorNotification errors={error} />
      <Container
        label="General Information"
        children={
          <>
            <TextField
              type={InputFieldType.TextInput}
              label="Payroll Process Name"
              value={singleItem.timekeeping.cutOff.name}
              {...(!isDisabled && { onClickLookUp: () => setOpenTKProcess(true), variant: FieldType.LookUp })}
              {...editableProps}
            />

            <TextField
              type={InputFieldType.TextInput}
              label="TK Process"
              value={singleItem.timekeeping.documentNo}
              {...(!isDisabled && { onClickLookUp: () => setOpenTKProcess(true), variant: FieldType.LookUp })}
              {...editableProps}
            />

            <TextField
              type={InputFieldType.TextInput}
              label="Coverage Dates"
              value={singleItem.timekeeping.cutOff.name}
            />
            <TextField
              type={InputFieldType.FieldGroup}
              leftLabel="Payment Frequency"
              rightLabel="Payroll Period"
              leftValue={singleItem.timekeeping.cutOff.paymentFrequency.name}
              rightValue={singleItem.timekeeping.cutOff.period.name}
            />
            <TextField
              type={InputFieldType.FieldGroup}
              leftLabel="Payroll Group"
              rightLabel="Pay Date"
              leftValue={singleItem.payrollGroup.name}
              rightValue={DateTimeUtils.getIsoDateFullWord(singleItem.timekeeping.cutOff.datePayoutSchedule)}
            />
            <TextField type={InputFieldType.TextArea} label="Remarks" value={singleItem.remarks} />

            <Stack gap={8}>
              <Text children="Payroll Option" className="text-[var(--dark-gray)] text-[15px] font-medium" />
              <Stack>
                <TextField
                  type={InputFieldType.CheckboxField}
                  label="Income and Deduction"
                  checked={payrollOption.applyIncomeAndDeduction || checkedIncDeduct}
                  onToggle={() => setCheckedIncDeduct(!checkedIncDeduct)}
                  {...editableProps}
                />
                <TextField
                  type={InputFieldType.CheckboxField}
                  label="Income and Deduction"
                  checked={payrollOption.applyLeaveConversion || checkedLeaveConversion}
                  onToggle={() => setCheckedLeaveConversion(!checkedLeaveConversion)}
                  {...editableProps}
                />
                <TextField
                  type={InputFieldType.CheckboxField}
                  label="Loan"
                  checked={payrollOption.applyLoan || checkedLoan}
                  onToggle={() => setCheckedLoan(!checkedLoan)}
                  {...editableProps}
                />
                <TextField
                  type={InputFieldType.CheckboxField}
                  label="13th Month"
                  checked={payrollOption.applyNthMonth || checkedNthMonth}
                  onToggle={() => setCheckedNthMonth(!checkedNthMonth)}
                  {...editableProps}
                />

                <TextField
                  type={InputFieldType.CheckboxField}
                  label="Retro Pay"
                  checked={payrollOption.applyRetroPay || checkedRetroPay}
                  onToggle={() => setCheckedRetroPay(!checkedRetroPay)}
                  {...editableProps}
                />

                <TextField
                  type={InputFieldType.CheckboxField}
                  label="Service Charge"
                  checked={payrollOption.applyServiceCharge || checkedServiceCharge}
                  onToggle={() => setCheckedServiceCharge(!checkedServiceCharge)}
                  {...editableProps}
                />
              </Stack>
            </Stack>
          </>
        }
      />
      <Container
        label="Detailed Information"
        children={
          <>
            <TextField label="Status" type={InputFieldType.StatusField} value={singleItem.filingStatus.name} />
            <TextField
              type={InputFieldType.FieldGroup}
              leftLabel="Document No."
              rightLabel="Transaction Date"
              leftValue={singleItem.documentNo}
              rightValue={DateTimeUtils.getIsoDateFullWord(singleItem.dateTransaction)}
            />
            <TextField type={InputFieldType.TextInput} label="Date Posted" value={datePosted} />
          </>
        }
      />

      <TKProcessListModal
        onSelect={onHandleSelect}
        selectedRecords={selectedTKProcessListRecord}
        setSelectedRecords={setSelectedTKProcessListRecord!}
      />
    </Flex>
  );
}
