import { useEditPersonalInfoForm } from "@shared/hooks/useForm/Profile";
import SuccessAlert, { AlertName } from "./alert/SuccessAlert";
import { useProfileStore } from "../../store";
import { useEditContactsForm } from "@shared/hooks/useForm/ProfileContacts";
import { useEditDependentsForm } from "@shared/hooks/useForm/ProfileDependents";
import { useEditEducationalForm } from "@shared/hooks/useForm/ProfileEducationalAttainment";
import { useEditEmploymentHistoryForm } from "@shared/hooks/useForm/ProfileEmploymentHistory";
import { useEditOtherInfoForm } from "@shared/hooks/useForm/ProfileOtherInfo";
import { useEditFamilyForm } from "@shared/hooks/useForm/ProfleFamilyInfo";
import { useEditProfileAddressForm } from "@shared/hooks/useForm/ProfileAddress";
import {
  EditAddressInfoModal,
  EditContactPersonsModal,
  EditDependentsModal,
  EditEducationalAttainmentModal,
  EditEmploymentHistoryModal,
  EditFamilyInfoModal,
  EditOtherInfoModal,
  EditPersonalInfoModal,
} from "./dialog";
import {
  DiscardConfirmation,
  UpdateAddressInfoConfirmation,
  UpdateContactPersonsConfirmation,
  UpdateDependentsConfirmation,
  UpdateEducationalConfirmation,
  UpdateEmploymentHistoryConfirmation,
  UpdateFamilyInfoConfirmation,
  UpdateOtherInfoConfirmation,
  UpdatePersonalInfoConfirmation,
} from "./confirmation";
import { DiscardName } from "./confirmation/DiscardConfirmation";

export function Modal() {
  const { ...props } = useProfileStore();
  const personalInfoForm = useEditPersonalInfoForm();
  const addressInfoForm = useEditProfileAddressForm();
  const familyInfoForm = useEditFamilyForm();
  const contactPersonForm = useEditContactsForm();
  const dependentsForm = useEditDependentsForm();
  const educationalForm = useEditEducationalForm();
  const employmentHistoryForm = useEditEmploymentHistoryForm();
  const otherInfoForm = useEditOtherInfoForm();

  return (
    <>
      <EditPersonalInfoModal editPersonalInfoForm={personalInfoForm} />
      <UpdatePersonalInfoConfirmation editPersonalInfoForm={personalInfoForm} />
      <SuccessAlert
        opened={props.successAlert === AlertName.Personalnfo}
        title="Successfully Submitted"
        message="Your Personal Information has been successfully updated."
      />

      <DiscardConfirmation
        opened={props.discardConfirmation === DiscardName.Personalnfo}
        onHandleDiscard={() => {
          props.setDiscardConfirmation("");
          props.setEditPersonalInfo(false);
          personalInfoForm.reset();
        }}
      />

      <EditAddressInfoModal editAddressForm={addressInfoForm} />
      <UpdateAddressInfoConfirmation editAddressInfoForm={addressInfoForm} />
      <SuccessAlert
        opened={props.successAlert === AlertName.AddressInfo}
        title="Successfully Submitted"
        message="Your Address Information has been successfully updated."
      />

      <EditFamilyInfoModal editFamilyInfoForm={familyInfoForm} />
      <UpdateFamilyInfoConfirmation editFamilyInfoForm={familyInfoForm} />
      <SuccessAlert
        opened={props.successAlert === AlertName.FamilyInfo}
        title="Successfully Submitted"
        message="Your Family Information has been successfully updated."
      />

      <EditContactPersonsModal editContactsForm={contactPersonForm} />
      <UpdateContactPersonsConfirmation editContactsForm={contactPersonForm} />
      <SuccessAlert
        opened={props.successAlert === AlertName.ContactPersons}
        title="Successfully Submitted"
        message="Your Contacts has been successfully updated."
      />

      <EditDependentsModal editDependentsForm={dependentsForm} />
      <UpdateDependentsConfirmation editDependentsForm={dependentsForm} />
      <SuccessAlert
        opened={props.successAlert === AlertName.Dependents}
        title="Successfully Submitted"
        message="Your Dependents Information has been successfully updated."
      />

      <EditEducationalAttainmentModal editEducationalForm={educationalForm} />
      <UpdateEducationalConfirmation editEducationalForm={educationalForm} />
      <SuccessAlert
        opened={props.successAlert === AlertName.EducationalAttainment}
        title="Successfully Submitted"
        message="Your Educational Information has been successfully updated."
      />

      <EditEmploymentHistoryModal editEmploymentHistory={employmentHistoryForm} />
      <UpdateEmploymentHistoryConfirmation editEmploymentHistory={employmentHistoryForm} />
      <SuccessAlert
        opened={props.successAlert === AlertName.EmploymentHistory}
        title="Successfully Submitted"
        message="Your Employment History Information has been successfully updated."
      />

      <EditOtherInfoModal editOtherInfoForm={otherInfoForm} />
      <UpdateOtherInfoConfirmation editOtherInfoForm={otherInfoForm} />
      <SuccessAlert
        opened={props.successAlert === AlertName.OthersInfo}
        title="Successfully Submitted"
        message="Your Other Information has been successfully updated."
      />
    </>
  );
}
