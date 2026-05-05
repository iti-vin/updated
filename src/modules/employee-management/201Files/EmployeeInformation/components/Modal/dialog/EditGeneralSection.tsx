import { useEditEPInformationForm } from "@shared/hooks/useForm/EPInformation";
import { useFiles201Store } from "../../../store";
import { DiscardConfirmation, DiscardName } from "../confirmation";
import { FormGroup, Modal, TextInput } from "@shared/components";
import ModalFooterButton from "@shared/ui/modals/footer";
import { SimpleGrid, Stack } from "@mantine/core";
import { placeholder } from "shared/assets/data/placeholder.json";
import { FieldType } from "@shared/components/input-fields/text-input";
import EmployeeList from "@shared/modules/EmployeeList";
import { appendFormData } from "@shared/hooks/useAppendForm";
import ErrorNotification from "@shared/components/error-toast";
import { useEMProfileByIdQuery } from "../../../queries";
import { handleNameSuffixEmployee } from "@shared/utils/sharedUtils";
import { useEffect, useState } from "react";
import { Employee, EmployeeValues } from "@shared/api/lookups/employee";

type FormProps = ReturnType<typeof useEditEPInformationForm>;

interface Props {
  form: FormProps;
}

export function EditInformationModal({ form }: Props) {
  const store = useFiles201Store();

  const [reviewerSelected, setReviewerSelected] = useState<Employee[]>([EmployeeValues]);
  const [approverSelected, setApproverSelected] = useState<Employee[]>([EmployeeValues]);
  const [schedulerSelected, setSchedulerSelected] = useState<Employee[]>([EmployeeValues]);

  useEffect(() => {
    if (store.isOpenReviewer && form.values.Reviewer?.Id) {
      setReviewerSelected([{ id: form.values.Reviewer.Id, name: form.values.Reviewer.Name } as Employee]);
    }
  }, [store.isOpenReviewer]);

  useEffect(() => {
    if (store.isOpenApprover && form.values.Approver?.Id) {
      setApproverSelected([{ id: form.values.Approver.Id, name: form.values.Approver.Name } as Employee]);
    }
  }, [store.isOpenApprover]);

  useEffect(() => {
    if (store.isOpenScheduler && form.values.Scheduler?.Id) {
      setSchedulerSelected([{ id: form.values.Scheduler.Id, name: form.values.Scheduler.Name } as Employee]);
    }
  }, [store.isOpenScheduler]);

  const { data: existingValue } = useEMProfileByIdQuery(store.selectedEmployeeId!);

  const handleClose = () => {
    if (form.isDirty()) {
      store.setDiscardConfirmation(DiscardName.Information);
      return;
    }
    store.setEditInformation(false);
    store.setError("");
  };

  const openModal = store.isOpenEditInformation;

  useEffect(() => {
    if (!openModal || !store.setSelectedEmployeeId) return;

    if (!existingValue) return undefined;
    if (form.isDirty()) return;

    form.setValues({
      AccessNo: existingValue.recordInformation.workInformation.accessNo,
      Code: existingValue?.code ?? "",
      Reviewer: {
        Id: existingValue.recordInformation.reviewer?.id ?? null,
        Name: existingValue.recordInformation.reviewer?.name
          ? handleNameSuffixEmployee(existingValue.recordInformation.reviewer?.name)
          : "",
      },
      Approver: {
        Id: existingValue.recordInformation.approver?.id ?? null,
        Name: existingValue.recordInformation.approver?.name
          ? handleNameSuffixEmployee(existingValue.recordInformation.approver?.name)
          : "",
      },
      Scheduler: {
        Id: existingValue.recordInformation.scheduler?.id ?? null,
        Name: existingValue.recordInformation.scheduler?.name
          ? handleNameSuffixEmployee(existingValue.recordInformation.scheduler?.name)
          : "",
      },
    });
  }, [openModal, store.selectedEmployeeId, existingValue]);

  const handleSubmit = (values: typeof form.values) => {
    const formValues = {
      ...values,
      Code: values.Code,
      AccessNo: values.AccessNo,
      Reviewer: { Id: values.Reviewer.Id, Name: values.Reviewer.Name },
      Approver: { Id: values.Approver.Id, Name: values.Approver.Name },
      Scheduler: { Id: values.Scheduler.Id, Name: values.Scheduler.Name },
    };
    const formData = new FormData();
    appendFormData(formData, formValues);
    store.setRequestedInformationData(formValues);
    store.setFormData(formData);
    store.setEditInformation(false);
    store.setUpdateInformation(true);
  };

  if (!existingValue) return undefined;

  const formId = "update-profile-information";

  const onHandleSelectReviewer = (values: Employee[]) => {
    const value = values[0];
    store.setReviewer({ id: value.id, name: value.name });
    store.setOpenReviewer(false);
    form.setFieldValue("Reviewer.Id", value.id);
    form.setFieldValue("Reviewer.Name", value.name);
    setReviewerSelected([EmployeeValues]);
  };

  const onHandleSelectApprover = (values: Employee[]) => {
    const value = values[0];
    store.setApprover({ id: value.id, name: value.name });
    store.setOpenApprover(false);
    form.setFieldValue("Approver.Id", value.id);
    form.setFieldValue("Approver.Name", value.name);
    setApproverSelected([EmployeeValues]);
  };

  const onHandleSelectScheduler = (values: Employee[]) => {
    const value = values[0];
    store.setScheduler({ id: value.id, name: value.name });
    store.setOpenScheduler(false);
    form.setFieldValue("Scheduler.Id", value.id);
    form.setFieldValue("Scheduler.Name", value.name);
    setSchedulerSelected([EmployeeValues]);
  };

  return (
    <Modal
      opened={openModal}
      onClose={handleClose}
      header="Edit Information"
      formProps={{ id: formId, onSubmit: form.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton formId={formId} labelSubmit="Update" handleClose={handleClose} />}>
      <Stack>
        <ErrorNotification errors={store.error} />

        <FormGroup>
          <TextInput
            label={placeholder.employeeCode.label}
            placeholder={placeholder.employeeCode.placeholder}
            {...form.getInputProps("Code")}
            key={form.key("Code")}
          />
          <TextInput
            label={placeholder.accessNumber.label}
            placeholder={placeholder.accessNumber.placeholder}
            {...form.getInputProps("AccessNo")}
            key={form.key("AccessNo")}
          />
        </FormGroup>

        <FormGroup>
          <TextInput
            label={placeholder.reviewer.label}
            placeholder={placeholder.reviewer.placeholder}
            {...form.getInputProps("Reviewer.Id")}
            key={form.key("Reviewer.Id")}
            type={FieldType.LookUp}
            onClickLookUp={() => store.setOpenReviewer(true)}
            value={form.values.Reviewer?.Name}
          />
          <TextInput
            label={placeholder.approver.label}
            placeholder={placeholder.approver.placeholder}
            {...form.getInputProps("Approver.Id")}
            key={form.key("Approver.Id")}
            type={FieldType.LookUp}
            onClickLookUp={() => store.setOpenApprover(true)}
            value={form.values.Approver?.Name}
          />
        </FormGroup>

        <SimpleGrid className="grid-cols-1 md:grid-cols-2">
          <TextInput
            label={placeholder.scheduler.label}
            placeholder={placeholder.scheduler.placeholder}
            {...form.getInputProps("Scheduler.Id")}
            key={form.key("Scheduler.Id")}
            type={FieldType.LookUp}
            onClickLookUp={() => store.setOpenScheduler(true)}
            value={form.values.Scheduler?.Name}
            className="w-1/2"
          />
        </SimpleGrid>

        <EmployeeList
          onSelect={onHandleSelectReviewer}
          selectedRecords={reviewerSelected}
          setSelectedRecords={setReviewerSelected}
          opened={store.isOpenReviewer}
          onClose={() => store.setOpenReviewer(false)}
        />

        <EmployeeList
          onSelect={onHandleSelectApprover}
          selectedRecords={approverSelected}
          setSelectedRecords={setApproverSelected}
          opened={store.isOpenApprover}
          onClose={() => store.setOpenApprover(false)}
        />

        <EmployeeList
          onSelect={onHandleSelectScheduler}
          selectedRecords={schedulerSelected}
          setSelectedRecords={setSchedulerSelected}
          opened={store.isOpenScheduler}
          onClose={() => store.setOpenScheduler(false)}
        />
      </Stack>

      <DiscardConfirmation
        opened={store.isOpenDiscardConfirmation === DiscardName.Information}
        onHandleDiscard={() => {
          form.reset();
          store.setDiscardConfirmation("");
          store.setEditInformation(false);
          store.setViewRecord(true);
        }}
      />
    </Modal>
  );
}
