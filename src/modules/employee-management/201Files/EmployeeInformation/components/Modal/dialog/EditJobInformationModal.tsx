import { FormGroup, Modal, Select } from "@shared/components";
import { useFiles201Store } from "../../../store";
import { Box, Stack } from "@mantine/core";
import ModalFooterButton from "@shared/ui/modals/footer";
import {
  isRequiredToLogpArray,
  payrollGroupArray,
  resolveLookupName,
  unionMemberpArray,
} from "@shared/utils/sharedUtils";
import inputData from "shared/assets/data/placeholder.json";
import { useEditERJobInfoForm } from "@shared/hooks/useForm/ERJobInfo";
import { DiscardConfirmation, DiscardName } from "../confirmation/DiscardConfirmation";
import { appendFormData } from "@shared/hooks/useAppendForm";
import ErrorNotification from "@shared/components/error-toast";
import { useEffect } from "react";
import { useEMProfileByIdQuery } from "../../../queries";

type FormProps = ReturnType<typeof useEditERJobInfoForm>;

interface Props {
  form: FormProps;
}

export function EditJobInformationModal({ form }: Props) {
  const store = useFiles201Store();

  const handleOpen = store.isOpenEditJobInfo;

  const { data: profileItem } = useEMProfileByIdQuery(store.selectedEmployeeId!);

  const jobInfo = profileItem?.recordInformation.workInformation;
  const payrollGroup = profileItem?.recordInformation.payrollInformation.payrollGroup;

  useEffect(() => {
    if (!handleOpen || !store.selectedEmployeeId) return;
    if (!jobInfo || !payrollGroup) return;
    if (form.isDirty()) return;

    form.setValues({
      UnionMember: {
        Id: jobInfo.union.id,
        Name: jobInfo.union.name,
      },
      PayrollGroup: {
        Id: payrollGroup.id,
        Name: payrollGroup.name,
      },
      IsNotRequiredToLog: String(jobInfo.isRequiredToLog),
    });
  }, [handleOpen, store.selectedEmployeeId, jobInfo, payrollGroup]);

  if (!profileItem) return undefined;

  const handleClose = () => {
    if (form.isDirty()) {
      store.setDiscardConfirmation(DiscardName.JobInfo);
      return;
    }
    store.setEditJobInfo(false);
    store.setViewRecord(true);
    store.setError("");
  };

  const handleSubmit = (values: typeof form.values) => {
    const mapValues = {
      ...values,
      PayrollGroup: {
        Id: values.PayrollGroup.Id,
        Name: resolveLookupName(payrollGroupArray, values.PayrollGroup.Id),
      },
      UnionMember: {
        Id: values.UnionMember.Id,
        Name: resolveLookupName(unionMemberpArray, values.UnionMember.Id),
      },
      IsNotRequiredToLog: values.IsNotRequiredToLog,
    };

    store.setRequestedJobInfoData(mapValues);

    const formData = new FormData();
    appendFormData(formData, { ...mapValues, IsNotRequiredToLog: mapValues.IsNotRequiredToLog === "true" });

    store.setFormData(formData);
    store.setEditJobInfo(false);
    store.setUpdateJobInfo(true);
  };

  const field = inputData.placeholder;

  const formId = "update-job-info";

  return (
    <Modal
      opened={store.isOpenEditJobInfo}
      onClose={handleClose}
      header="Edit Job Information"
      formProps={{ id: formId, onSubmit: form.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton formId={formId} labelSubmit="Update" handleClose={handleClose} />}
      children={
        <Stack>
          <ErrorNotification errors={store.error} />
          <FormGroup>
            <Select
              label={field.payrollGroup.label}
              placeholder={field.payrollGroup.placeholder}
              data={payrollGroupArray}
              {...form.getInputProps("PayrollGroup.Id")}
              key={form.key("PayrollGroup.Id")}
              value={String(form.values.PayrollGroup.Id || "")}
            />
            <Select
              label={field.unionMember.label}
              placeholder={field.unionMember.placeholder}
              data={unionMemberpArray}
              {...form.getInputProps("UnionMember.Id")}
              key={form.key("UnionMember.Id")}
              value={String(form.values.UnionMember.Id || "")}
            />
          </FormGroup>
          <FormGroup>
            <Box className="w-1/2 pr-2">
              <Select
                label={field.requiredToLog.label}
                placeholder={field.requiredToLog.placeholder}
                data={isRequiredToLogpArray}
                {...form.getInputProps("IsNotRequiredToLog")}
                key={form.key("IsNotRequiredToLog")}
                value={String(form.values.IsNotRequiredToLog || "")}
              />
            </Box>
          </FormGroup>

          <DiscardConfirmation
            opened={store.isOpenDiscardConfirmation === DiscardName.JobInfo}
            onHandleDiscard={() => {
              form.reset();
              store.setDiscardConfirmation("");
              store.setEditJobInfo(false);
              store.setViewRecord(true);
            }}
          />
        </Stack>
      }
    />
  );
}
