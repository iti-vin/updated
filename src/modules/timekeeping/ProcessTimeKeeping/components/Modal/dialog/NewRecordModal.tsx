import { Stack } from "@mantine/core";
import { FormGroup, Modal, TextArea, TextInput } from "@shared/components";
import { useProcessTkStore } from "../../../store";
import { ModalNames } from "@shared/assets/enums/Modal";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { NewRecordProcessTk, useNewRecordProcessTkForm } from "@shared/hooks/useForm/ProcessTk";
import ErrorNotification from "@shared/components/error-toast";
import { CutoffPeridListModal } from "@shared/modules/CutoffPeriodListModal";
import { useCutoffPeriodListStore } from "@shared/modules/store/CutoffPeriodListStore";
import { useGlobalStore } from "@shared/store";
import { CutoffPeriodItems } from "@shared/api/lookups/cutoffPeriodList";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import ModalFooterButton from "@shared/ui/modals/footer";
import { useSetTimer } from "@shared/utils/SetTimer";
import { FieldType } from "@shared/components/input-fields/text-input";
import { useAuthGlobalStore } from "@shared/store/auth";
import { useCompanyByIdQuery } from "@shared/api/lookups/company";

type NewRequestFormValues = ReturnType<typeof useNewRecordProcessTkForm>;

interface Props {
  newForm: NewRequestFormValues;
  opened: boolean;
}

export function NewRecordModal({ opened, newForm }: Props) {
  const { setOpenDialog, setOpenConfirmation, setRequestData, error, setError, setFormData } = useProcessTkStore();
  const { jwt } = useAuthGlobalStore();
  const companyId = Number(jwt?.CompanyId);
  const { data: company } = useCompanyByIdQuery(companyId);

  const handleSubmit = (values: typeof newForm.values) => {
    const formData = new FormData();
    setRequestData({
      ...values,
      companyId: companyId,
    });
    appendFormData(formData, {
      ...values,
      company: companyId,
    });
    setFormData(formData);
    setOpenDialog(ModalNames.Empty);
    setOpenConfirmation(ModalNames.RequestConfirmation);
  };

  const handleClose = () => {
    if (newForm.isDirty()) setOpenConfirmation(ModalNames.DiscardConfirmation);
    return setOpenDialog(ModalNames.Empty);
  };

  const { cutoffPeriod, setCutoffPeriod, selectedRecords, setSelectedRecords } = useCutoffPeriodListStore();

  const { setOpenCutoffPeriodList } = useGlobalStore();
  const onHandleSelect = (values: CutoffPeriodItems[]) => {
    const selected = values[0];
    if (!selected) return;

    const mappedCutoff = {
      id: selected.id,
      name: toTitleCase(selected.name),
      dateFrom: DateTimeUtils.getIsoDateFull(selected.dateRange?.dateFrom ?? ""),
      dateTo: DateTimeUtils.getIsoDateFull(selected.dateRange?.dateTo ?? ""),
      datePayoutSchedule: DateTimeUtils.getIsoDateFull(selected.datePayoutSchedule ?? ""),
      periodId: selected.period.id,
      periodName: selected.period.name,
      paymentFrequencyId: selected.paymentFrequency.id,
      paymentFrequencyName: selected.paymentFrequency.name,
      payrollGroupId: 1,
      payrollGroupName: "Confi",
    };

    setCutoffPeriod(mappedCutoff);
    setOpenCutoffPeriodList(false);

    newForm.setValues((prev) => ({
      ...prev,
      companyId: companyId,
      cutOff: {
        ...prev.cutOff,
        id: mappedCutoff.id,
        name: mappedCutoff.name,
        dateFrom: mappedCutoff.dateFrom,
        dateTo: mappedCutoff.dateTo,
        datePayoutSchedule: mappedCutoff.datePayoutSchedule,
        paymentFrequency: {
          id: mappedCutoff.paymentFrequencyId,
          name: mappedCutoff.paymentFrequencyName,
        },
        period: {
          id: mappedCutoff.periodId,
          name: mappedCutoff.periodName,
        },
      },
      payrollGroup: {
        id: mappedCutoff.payrollGroupId,
        name: mappedCutoff.payrollGroupName,
      },
    }));
  };

  const handleDisabled = (values: NewRecordProcessTk) => {
    return !values.cutOff?.period?.name || !values.remarks;
  };

  useSetTimer(() => setError(""), opened);

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      header="New Timekeeping Processing"
      formProps={{ id: "generate-tk-processing", onSubmit: newForm.onSubmit(handleSubmit) }}
      footer={
        <ModalFooterButton
          formId="generate-tk-processing"
          disabled={handleDisabled(newForm.values)}
          handleClose={handleClose}
        />
      }>
      <Stack>
        <ErrorNotification errors={error} />
        <TextInput label="Company" value={company?.name.businessName} readOnly isDisabled />

        <FormGroup>
          <TextInput
            withAsterisk
            label="Cutoff Period Name"
            placeholder="Select cutoff period"
            {...newForm.getInputProps("cutOff.period.name")}
            key={newForm.key("cutOff.period.name")}
            type={FieldType.LookUp}
            onClickLookUp={() => setOpenCutoffPeriodList(true)}
          />

          <TextInput
            label="Coverage Dates"
            placeholder="Select coverage dates"
            isDisabled
            readOnly
            {...newForm.getInputProps("cutOff.name")}
            key={newForm.key("cutOff.name")}
          />
        </FormGroup>
        <FormGroup>
          <TextInput
            label="Payroll Group"
            placeholder={cutoffPeriod.name !== "" ? undefined : "Select payroll group"}
            isDisabled
            readOnly
            {...newForm.getInputProps("payrollGroup.name")}
            key={newForm.key("payrollGroup.name")}
          />
          <TextInput
            label="Payment Frequency"
            placeholder="Select payment frequency"
            isDisabled
            readOnly
            {...newForm.getInputProps("cutOff.paymentFrequency.name")}
            key={newForm.key("cutOff.paymentFrequency.name")}
          />
        </FormGroup>
        <TextArea
          withAsterisk
          label="Reason"
          placeholder="Enter reason"
          {...newForm.getInputProps("remarks")}
          key={newForm.key("remarks")}
        />
        <CutoffPeridListModal
          onSelect={onHandleSelect}
          selectedCutoffRecords={selectedRecords}
          setSelectedCutoffRecords={setSelectedRecords!}
        />
      </Stack>
    </Modal>
  );
}
