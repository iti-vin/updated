import { Modal, TextInput } from "@shared/components";
import { useEmployeeProfileStore } from "../../store";
import { SimpleGrid } from "@mantine/core";
import { FieldType } from "@shared/components/input-fields/text-input";
import ModalFooterButton from "@shared/ui/modals/footer";
import DiscardConfirmation, { DiscardEdit } from "./confirmation/DiscardConfirmation";

export function EditInformationModal() {
  const { isEditInformation, openDiscardEditInformation, setIsEditInformation, setDiscardEditInformation } =
    useEmployeeProfileStore();

  const handleClose = () => setIsEditInformation(false);

  const onHandleDiscard = () => {
    setDiscardEditInformation("");
    setIsEditInformation(false);
  };
  return (
    <Modal
      opened={isEditInformation}
      onClose={handleClose}
      header="Edit Information"
      footer={
        <ModalFooterButton
          handleClose={() => setDiscardEditInformation(DiscardEdit.EditInformation)}
          handleSubmit={() => {
            setIsEditInformation(false);
          }}
          labelSubmit="Update"
        />
      }
      children={
        <>
          <SimpleGrid className="md: grid-cols-1 2xl:grid-cols-2">
            <TextInput label="Employee Code" placeholder="Enter employee code " />
            <TextInput label="Access No." placeholder="Enter access number " />
            <TextInput
              label="Reviewer"
              placeholder="Select Reviewer"
              type={FieldType.LookUp}
              onClickLookUp={() => []}
            />
            <TextInput
              label="Approver"
              placeholder="Select Approver"
              type={FieldType.LookUp}
              onClickLookUp={() => []}
            />
            <TextInput
              label="Scheduler"
              placeholder="Select Scheduler "
              type={FieldType.LookUp}
              onClickLookUp={() => []}
            />
          </SimpleGrid>

          <DiscardConfirmation
            opened={openDiscardEditInformation === DiscardEdit.EditInformation}
            onClose={() => setDiscardEditInformation("")}
            onHandleDiscard={onHandleDiscard}
          />
        </>
      }
    />
  );
}
