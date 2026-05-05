import { Modal } from "@shared/components";
import { ERRequirementItems, useEditERRequirementsForm } from "@shared/hooks/useForm/ERRequirements";
import ModalFooterButton from "@shared/ui/modals/footer";
import { useEffect, useState } from "react";
import { placeholder } from "shared/assets/data/placeholder.json";
import { Stack, Text } from "@mantine/core";
import { getFileNameType, requirementsArray } from "@shared/utils/sharedUtils";
import { queryClient } from "@/services/client.ts";
import ErrorNotification from "@shared/components/error-toast/index.tsx";
import { appendFormData } from "@shared/hooks/useAppendForm.tsx";
import { useFiles201Store } from "../../../store";
import { ModalName } from "../../../constant";
import { EMQueryName } from "../../../queries";
import { useEPRequirementsMutation } from "../../../api/mutation";
import { FileUploadRequirements, FileAttachmentField } from "../../../ui";
import { DiscardConfirmation } from "../confirmation";

type FormProps = ReturnType<typeof useEditERRequirementsForm>;

interface Props {
  form: FormProps;
  existingFile: string;
}

export function EditRequirementModal({ form, existingFile }: Props) {
  const store = useFiles201Store();

  useEffect(() => {
    setCurrentFile(existingFile);
  }, [existingFile]);

  const openModal = store.openDialog === ModalName.Requirements;

  const [currentFile, setCurrentFile] = useState<string>(existingFile);

  const requirement = currentFile ? getFileNameType(currentFile) : [];

  const handleRemoveFile = () => {
    setCurrentFile("");
    form.setFieldValue("FileAttachment", "");
  };

  const formId = "update-er-requirements";

  const handleClose = () => {
    if (form.isDirty()) {
      store.setDiscardConfirmation(ModalName.Requirements);
      return;
    }
    store.setDialog("");
    store.setViewRecord(true);
    store.setError("");
  };

  const handleSuccess = () => {
    queryClient.invalidateQueries({
      queryKey: [EMQueryName.ERProfileById, store.selectedEmployeeId],
    });
    store.setDialog("");
    store.setSuccessAlert(ModalName.Requirements);
    store.setError("");
    setCurrentFile("");
  };

  const { mutate: updateRequirements } = useEPRequirementsMutation({
    id: store.selectedEmployeeId!,
    onSuccess: handleSuccess,
  });

  const handleSubmit = (values: typeof form.values) => {
    const formData = new FormData();

    appendFormData(formData, {
      FileAttachment: currentFile ?? "",
    });

    values.Requirements.forEach((req, index) => {
      formData.append(`Requirements[${index}].type`, req.type);
      formData.append(`Requirements[${index}].uploadedFile`, req.uploadedFile!);
      console.log(req.uploadedFile);
    });

    updateRequirements(formData);
  };

  if (!openModal) return null;

  return (
    <Modal
      opened={openModal}
      onClose={handleClose}
      header="Edit 201 Files"
      formProps={{
        id: formId,
        onSubmit: form.onSubmit(handleSubmit),
      }}
      footer={<ModalFooterButton formId={formId} handleClose={handleClose} labelSubmit="Update" />}>
      <Stack>
        <ErrorNotification errors={store.error} />
        <Text className="text-[var(--dark-gray)] font-semibold text-lg">201 Files</Text>

        {requirement.length > 0
          ? requirement.map((item) => (
              <FileAttachmentField
                key={item.name}
                label={item.type}
                fileName={item.name}
                fileSize=""
                removeOnClick={handleRemoveFile}
              />
            ))
          : null}

        <FileUploadRequirements
          required
          form={form}
          label={placeholder.attachment.label}
          multiple
          maxFiles={10}
          lz="md"
          selectData={requirementsArray}
          selectPlaceholder={placeholder.fileType.label}
          errors={form.errors.FileAttachment}
          {...form.getInputProps("Requirements")}
          onChange={(fileList: File[]) => {
            const updatedRequirements: ERRequirementItems[] = fileList.map((file) => ({
              uploadedFile: file,
              type: "",
            }));
            form.setFieldValue("Requirements", updatedRequirements);
          }}
        />
      </Stack>

      <DiscardConfirmation
        opened={store.isOpenDiscardConfirmation === ModalName.Requirements}
        onHandleDiscard={() => {
          form.reset();
          store.setDiscardConfirmation("");
          store.setDialog("");
          store.setViewRecord(true);
        }}
      />
    </Modal>
  );
}
