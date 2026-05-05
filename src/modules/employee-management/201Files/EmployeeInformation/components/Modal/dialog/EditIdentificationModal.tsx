import { FormGroup, Modal, TextInput } from "@shared/components";
import { Stack } from "@mantine/core";
import ModalFooterButton from "@shared/ui/modals/footer";
import { ERIdentificationFormProps, useEditERIdentificationForm } from "@shared/hooks/useForm/ERIdentification";
import { useFiles201Store } from "../../../store";
import { ModalName } from "../../../constant";
import { placeholder } from "shared/assets/data/placeholder.json";
import ErrorNotification from "@shared/components/error-toast";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { useEffect } from "react";
import { useEMProfileByIdQuery } from "../../../queries";
import { DiscardConfirmation } from "../confirmation";

type FormProps = ReturnType<typeof useEditERIdentificationForm>;

interface Props {
  form: FormProps;
}
export function EditIdentificationModal({ form }: Props) {
  const store = useFiles201Store();

  const handleOpen = store.openDialog === ModalName.Identification;

  const { data: profileItem } = useEMProfileByIdQuery(store.selectedEmployeeId!);

  const identification = profileItem?.personalInformation?.identification;

  useEffect(() => {
    if (!handleOpen || !store.setSelectedEmployeeId) return;

    if (!identification) return undefined;

    if (form.isDirty()) return;

    form.setValues({
      DriversLicenseNo: identification.driversLicenseNo,
      GSISNo: identification.gsisNo,
      HDMFNo: identification.hdmfNo,
      PassportNo: identification.passportNo,
      PHICNo: identification.phicNo,
      RDOCode: identification.rdoCode,
      SSSNo: identification.sssNo,
      TINNo: identification.tinNo,
    });
  }, [handleOpen, store.selectedEmployeeId, identification]);

  const handleClose = () => {
    if (form.isDirty()) {
      store.setDiscardConfirmation(ModalName.Identification);
      return;
    }
    store.setDialog("");
    store.setViewRecord(true);
    store.setError("");
  };

  const handleSubmit = (values: ERIdentificationFormProps) => {
    const formData = new FormData();

    appendFormData(formData, { ...values });

    store.setFormData(formData);
    store.setDialog("");
    store.setConfirmation(ModalName.Identification);
    store.setRequestIdentificationData({ ...values });
  };

  if (!profileItem) return null;

  const formId = "update-ep-identification";

  return (
    <Modal
      opened={store.openDialog === ModalName.Identification}
      onClose={handleClose}
      header="Edit Identification Information"
      formProps={{ id: formId, onSubmit: form.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton formId={formId} labelSubmit="Update" handleClose={handleClose} />}
      children={
        <Stack>
          <ErrorNotification errors={store.error} />
          <FormGroup>
            <TextInput
              maxLength={10}
              label={placeholder.sssNo.label}
              placeholder={placeholder.sssNo.placeholder}
              {...form.getInputProps("SSSNo")}
              key={form.key("SSSNo")}
            />
            <TextInput
              maxLength={12}
              label={placeholder.hdmfNo.label}
              placeholder={placeholder.hdmfNo.placeholder}
              {...form.getInputProps("HDMFNo")}
              key={form.key("HDMFNo")}
            />
          </FormGroup>

          <FormGroup>
            <TextInput
              maxLength={12}
              label={placeholder.philHealthNo.label}
              placeholder={placeholder.philHealthNo.placeholder}
              {...form.getInputProps("PHICNo")}
              key={form.key("PHICNo")}
            />
            <TextInput
              maxLength={11}
              label={placeholder.gsisNo.label}
              placeholder={placeholder.gsisNo.placeholder}
              {...form.getInputProps("GSISNo")}
              key={form.key("GSISNo")}
            />
          </FormGroup>

          <FormGroup>
            <TextInput
              maxLength={12}
              label={placeholder.driverLicense.label}
              placeholder={placeholder.driverLicense.placeholder}
              {...form.getInputProps("DriversLicenseNo")}
              key={form.key("DriversLicenseNo")}
            />
            <TextInput
              maxLength={9}
              label={placeholder.tinNo.label}
              placeholder={placeholder.tinNo.placeholder}
              {...form.getInputProps("TINNo")}
              key={form.key("TINNo")}
            />
          </FormGroup>
          <FormGroup>
            <TextInput
              maxLength={9}
              label={placeholder.passport.label}
              placeholder={placeholder.passport.placeholder}
              {...form.getInputProps("PassportNo")}
              key={form.key("PassportNo")}
            />
            <TextInput
              maxLength={4}
              label={placeholder.rdoNo.label}
              placeholder={placeholder.rdoNo.placeholder}
              {...form.getInputProps("RDOCode")}
              key={form.key("RDOCode")}
            />
          </FormGroup>

          <DiscardConfirmation
            opened={store.isOpenDiscardConfirmation === ModalName.Identification}
            onHandleDiscard={() => {
              form.reset();
              store.setDiscardConfirmation("");
              store.setDialog("");
              store.setViewRecord(true);
            }}
          />
        </Stack>
      }
    />
  );
}
