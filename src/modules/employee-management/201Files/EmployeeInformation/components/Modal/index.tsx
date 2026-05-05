import { useEditERJobInfoForm } from "@shared/hooks/useForm/ERJobInfo";
import { useFiles201Store } from "../../store";
import SuccessAlert, { AlertName } from "./alert/SuccessAlert";
import { EmployeeSetupConfirmation, UpdateEROtherInfoConfirmation, UpdateJobInfoConfirmation } from "./confirmation";
import {
  BatchUpload,
  EditJobInformationModal,
  EditOtherInfoModal,
  EditPayrollInformationModal,
  EditTeamAccessModal,
  EditTimekeepingModal,
  NewEmployeeModal,
  NewEmployeeMultiStepModal,
  ViewRecord,
} from "./dialog";
import { useEditERTimekeepingForm } from "@shared/hooks/useForm/ERTimekeeping";
import { useEditERPayrollForm } from "@shared/hooks/useForm/ERPayroll";
import { erTeamItemValues, useEditERTeamsForm } from "@shared/hooks/useForm/ERTeams";
import { useEditEROtherInfoForm } from "@shared/hooks/useForm/EROtherInfo";
import { EditInformationModal } from "./dialog/EditGeneralSection";
import { useEditEPInformationForm } from "@shared/hooks/useForm/EPInformation";
import { UpdateInformationConfirmation } from "./confirmation/UpdateInformation";
import { UpdateTimekeepingConfirmation } from "./confirmation/UpdateTimekeepingConfirmation";
import { UpdatePayrollConfirmation } from "./confirmation/UpdatePayrollConfirmation";
import { EditBasicInfoModal } from "./dialog/EditBasicInformation";
import { useEditERBasicInfoForm } from "@shared/hooks/useForm/ERBasicInformation";
import { useEditERAddressForm } from "@shared/hooks/useForm/ERAddress";
import { useEditERIdentificationForm } from "@shared/hooks/useForm/ERIdentification";
import { useEditERFamilyForm } from "@shared/hooks/useForm/ERFamily";
import { useEditContactsForm } from "@shared/hooks/useForm/ProfileContacts";
import { useEditDependentsForm } from "@shared/hooks/useForm/ProfileDependents";
import { useEditEducationalForm } from "@shared/hooks/useForm/ProfileEducationalAttainment";
import { UpdateBasicInfoConfirmation } from "./confirmation/UpdateBasicInfoConfirmation";
import { ModalName } from "../../constant";
import { EditAddressModal } from "./dialog/EditAddressModal";
import { UpdateAddressInfoConfirmation } from "./confirmation/UpdateAddressConfirmation";
import { EditIdentificationModal } from "./dialog/EditIdentificationModal";
import { UpdateIdentificationConfirmation } from "./confirmation/UpdateIdentificationConfirmation";
import { EditFamilyModal } from "./dialog/EditFamilyModal";
import { UpdateFamilyConfirmation } from "./confirmation/UpdateFamilyConfirmation";
import { EditDependentsModal } from "./dialog/EditDependentsModal";
import { UpdateDependentsConfirmation } from "./confirmation/UpdateDependentsConfirmation";
import { EditContactPersonsModal } from "./dialog/EditContactPersonsModal";
import { UpdateContactPersonsConfirmation } from "./confirmation/UpdateContactPersonsConfirmation";
import { EditEducationalAttainmentModal } from "./dialog/EditEducationalAttainmentModal";
import { UpdateEducationalConfirmation } from "./confirmation/UpdateEducationalConfirmation";
import { EditEmploymentHistoryModal } from "./dialog/EditEmploymentHistoryModal";
import { useEditEREmploymentHistoryForm } from "@shared/hooks/useForm/EREmploymentHistories";
import { UpdateEmploymentHistoryConfirmation } from "./confirmation/UpdateEmploymentHistoryConfirmation";
import { EditRequirementModal } from "./dialog/EditRequirementsModal";
import { useEditERRequirementsForm } from "@shared/hooks/useForm/ERRequirements";
import { FilterByModal } from "./dialog/TeamsFilterModal/FilterByModal";
import PositionLevelListModal from "@shared/modules/maintenance/PositionLevelListModal";
import DesignationListModal from "@shared/modules/maintenance/DesignationListModal";
import SectionListModal from "@shared/modules/maintenance/SectionListModal";
import DivisionListModal from "@shared/modules/maintenance/Divisions";
import DepartmentListModal from "@shared/modules/maintenance/Departments";
import { Department } from "@shared/api/lookups/department";
import { DivisionItems } from "@shared/api/lookups/division";
import { BranchListModal } from "@shared/modules/maintenance/Branches";
import { useTeamsFilterForm } from "./dialog/TeamsFilterModal/form";
import { UpdateTeamsConfirmation } from "./confirmation/UpdateTeamsConfirmation";
import { BranchItems } from "@shared/api/lookups/branch";
import { useEMProfileByIdQuery } from "../../queries";
import { useEmploymentRecordNewForm } from "@shared/hooks/useForm/EmploymentRecordsNew";

export function Modal() {
  const store = useFiles201Store();

  const { data: profileItem } = useEMProfileByIdQuery(store.selectedEmployeeId!);

  const jobInfoForm = useEditERJobInfoForm();
  const timekeepingForm = useEditERTimekeepingForm();
  const payrollForm = useEditERPayrollForm();
  const teamsForm = useEditERTeamsForm();
  const otherInfoForm = useEditEROtherInfoForm();
  const infoForm = useEditEPInformationForm();
  const basicInfoForm = useEditERBasicInfoForm();
  const addressForm = useEditERAddressForm();
  const identificationForm = useEditERIdentificationForm();
  const familyForm = useEditERFamilyForm();
  const contactForm = useEditContactsForm();
  const dependentForm = useEditDependentsForm();
  const educationalForm = useEditEducationalForm();
  const employmentHistoryForm = useEditEREmploymentHistoryForm();
  const requirementsForm = useEditERRequirementsForm();
  const teamsFilterForm = useTeamsFilterForm();
  const erNewForm = useEmploymentRecordNewForm();

  const handleSelectBranch = (values: BranchItems[]) => {
    store.setSelectedBranchRecord(values);
    if (values.length > 0) {
      const first = values[0];
      if (!first) return undefined;

      teamsForm.setFieldValue("0.branch", {
        id: first.id,
        name: first.name,
      });
    }
  };
  const handleSelectDepartment = (values: Department[]) => {
    store.setSelectedDepartmentRecord(values);
    if (values.length > 0) {
      const first = values[0];
      if (!first) return undefined;

      teamsForm.setFieldValue("0.department", {
        id: first.id,
        name: first.name,
      });
    }
  };

  const handleSelectDivision = (values: DivisionItems[]) => {
    store.setSelectedDivisionRecord(values);
    if (values.length > 0) {
      const first = values[0];
      if (!first) return undefined;

      teamsForm.setFieldValue("0.division", {
        id: first.id,
        name: first.name,
      });
    }
  };

  const handleSelectSection = (values: any[]) => {
    store.setSelectedSectionRecord(values);
    if (values.length > 0) {
      const first = values[0];
      if (!first) return undefined;

      teamsForm.setFieldValue("0.section", {
        id: first.id,
        name: first.name,
      });
    }
  };

  const handleSelectDesignation = (values: any[]) => {
    store.setSelectedDesignationRecord(values);
    if (values.length > 0) {
      const first = values[0];
      if (!first) return undefined;

      teamsForm.setFieldValue("0.designation", {
        id: first.id,
        name: first.name,
      });
    }
  };

  const handleSelectPosition = (values: any[]) => {
    store.setSelectedPositionLevelRecord(values);
    if (values.length > 0) {
      const first = values[0];
      if (!first) return undefined;

      teamsForm.setFieldValue("0.position", {
        id: first.id,
        name: first.name,
      });
    }
  };

  return (
    <>
      <ViewRecord />

      <NewEmployeeModal form={erNewForm} />

      <NewEmployeeMultiStepModal
        opened={store.openDialog === ModalName.NewEmployeeeMultiStep}
        onClose={() => store.setDialog("")}
      />

      <BatchUpload />

      <EmployeeSetupConfirmation form={erNewForm} />

      <EditJobInformationModal form={jobInfoForm} />
      <UpdateJobInfoConfirmation form={jobInfoForm} />
      <SuccessAlert
        title="Successfully Updated"
        message="The job information has been successfully updated."
        opened={store.isOpenSuccessAlert === AlertName.JobInfo}
        onClose={() => {
          store.setSuccessAlert("");
          store.setViewRecord(true);
        }}
      />

      <EditPayrollInformationModal form={payrollForm} items={profileItem!} />
      <UpdatePayrollConfirmation form={payrollForm} />
      <SuccessAlert
        title="Successfully Updated"
        message="You have successfully updated the payroll information."
        opened={store.isOpenSuccessAlert === AlertName.Payroll}
        onClose={() => {
          store.setSuccessAlert("");
          store.setViewRecord(true);
        }}
      />

      <EditTimekeepingModal form={timekeepingForm} items={profileItem!} />
      <UpdateTimekeepingConfirmation form={timekeepingForm} items={profileItem!} />
      <SuccessAlert
        title="Successfully Updated"
        message="The timekeeping has been successfully updated."
        opened={store.isOpenSuccessAlert === AlertName.Timekeeping}
        onClose={() => {
          store.setSuccessAlert("");
          store.setViewRecord(true);
        }}
      />

      <EditTeamAccessModal form={teamsForm} />
      <FilterByModal form={teamsFilterForm} />
      <UpdateTeamsConfirmation form={teamsForm} />
      <SuccessAlert
        title="Successfully Updated"
        message="The teams has been successfully updated."
        opened={store.isOpenSuccessAlert === ModalName.Teams}
        onClose={() => {
          store.setSuccessAlert("");
          store.setViewRecord(true);
          store.setRequestedTeamsData([erTeamItemValues]);
        }}
      />

      <BranchListModal
        opened={store.isOpenBranchList}
        onClose={() => store.setBranchList(false)}
        selectedBranches={store.selectedBranchRecord}
        setSelectedBranches={store.setSelectedBranchRecord}
        onSelect={(records) => {
          store.setSelectedBranchRecord(records);
          store.setBranchList(false);
          store.setDialog(ModalName.FilterBy);
        }}
        onSelectedRecordsChange={handleSelectBranch}
      />

      <DepartmentListModal
        opened={store.isOpenDepartmentList}
        onClose={() => store.setDepartmentList(false)}
        selectedDepartments={store.selectedDepartmentRecord}
        setSelectedDepartments={store.setSelectedDepartmentRecord}
        onSelectRecords={(records) => {
          store.setSelectedDepartmentRecord(records);
          store.setDepartmentList(false);
          store.setDialog(ModalName.FilterBy);
        }}
        onSelectedRecordsChange={handleSelectDepartment}
      />

      <DivisionListModal
        opened={store.isOpenDivisionList}
        onClose={() => store.setDivisionList(false)}
        selectedDivisions={store.selectedDivisionRecord}
        setSelectedDivisions={store.setSelectedDivisionRecord}
        onSelectRecords={(records) => {
          store.setSelectedDivisionRecord(records);
          store.setDivisionList(false);
          store.setDialog(ModalName.FilterBy);
        }}
        onSelectedRecordsChange={handleSelectDivision}
      />

      <SectionListModal
        opened={store.isOpenSectionList}
        onClose={() => store.setSectionList(false)}
        selectedSection={store.selectedSectionRecord}
        setSelectedSection={store.setSelectedSectionRecord}
        onSelectRecords={(records) => {
          store.setSelectedSectionRecord(records);
          store.setSectionList(false);
          store.setDialog(ModalName.FilterBy);
        }}
        onSelectedRecordsChange={handleSelectSection}
      />

      <DesignationListModal
        opened={store.isOpenDesignationList}
        onClose={() => store.setDesignationList(false)}
        selectedDesignation={store.selectedDesignationRecord}
        setSelectedDesignation={store.setSelectedDesignationRecord}
        onSelectRecords={(records) => {
          store.setSelectedDesignationRecord(records);
          store.setDesignationList(false);
          store.setDialog(ModalName.FilterBy);
        }}
        onSelectedRecordsChange={handleSelectDesignation}
      />

      <PositionLevelListModal
        opened={store.isOpenPositionLevelList}
        onClose={() => store.setPositionLevelList(false)}
        selectedPositionLevel={store.selectedPositionLevelRecord}
        setSelectedPositionLevel={store.setSelectedPositionLevelRecord}
        onSelectRecords={(records) => {
          store.setSelectedPositionLevelRecord(records);
          store.setPositionLevelList(false);
          store.setDialog(ModalName.FilterBy);
        }}
        onSelectedRecordsChange={handleSelectPosition}
      />

      <EditOtherInfoModal form={otherInfoForm} items={profileItem!} />
      <UpdateEROtherInfoConfirmation form={otherInfoForm} />
      <SuccessAlert
        title="Successfully Updated"
        message="The other information has been successfully updated."
        opened={store.isOpenSuccessAlert === AlertName.OtherInfo}
        onClose={() => {
          store.setSuccessAlert("");
          store.setViewRecord(true);
        }}
      />

      <EditInformationModal form={infoForm} />
      <UpdateInformationConfirmation form={infoForm} />
      <SuccessAlert
        title="Successfully Updated"
        message="You have successfully updated the personal information."
        opened={store.isOpenSuccessAlert === AlertName.Information}
        onClose={() => {
          store.setSuccessAlert("");
          store.setViewRecord(true);
        }}
      />

      <EditBasicInfoModal form={basicInfoForm} />
      <UpdateBasicInfoConfirmation form={basicInfoForm} />
      <SuccessAlert
        title="Successfully Updated"
        message="You have successfully updated the personal information."
        opened={store.isOpenSuccessAlert === ModalName.BasicInformation}
        onClose={() => {
          store.setSuccessAlert("");
          store.setViewRecord(true);
        }}
      />

      <EditAddressModal form={addressForm} />
      <UpdateAddressInfoConfirmation form={addressForm} />
      <SuccessAlert
        title="Successfully Updated"
        message="You have successfully updated the address information."
        opened={store.isOpenSuccessAlert === ModalName.Address}
        onClose={() => {
          store.setSuccessAlert("");
          store.setViewRecord(true);
        }}
      />

      <EditIdentificationModal form={identificationForm} />
      <UpdateIdentificationConfirmation form={identificationForm} />
      <SuccessAlert
        title="Successfully Updated"
        message="You have successfully updated the identification information."
        opened={store.isOpenSuccessAlert === ModalName.Identification}
        onClose={() => {
          store.setSuccessAlert("");
          store.setViewRecord(true);
        }}
      />

      <EditFamilyModal form={familyForm} />
      <UpdateFamilyConfirmation form={familyForm} />
      <SuccessAlert
        title="Successfully Updated"
        message="You have successfully updated the family information."
        opened={store.isOpenSuccessAlert === ModalName.Family}
        onClose={() => {
          store.setSuccessAlert("");
          store.setViewRecord(true);
        }}
      />

      <EditDependentsModal form={dependentForm} />
      <UpdateDependentsConfirmation form={dependentForm} />
      <SuccessAlert
        title="Successfully Updated"
        message="You have successfully updated the family information."
        opened={store.isOpenSuccessAlert === ModalName.Dependents}
        onClose={() => {
          store.setSuccessAlert("");
          store.setViewRecord(true);
        }}
      />

      <EditContactPersonsModal form={contactForm} />
      <UpdateContactPersonsConfirmation form={contactForm} />
      <SuccessAlert
        title="Successfully Updated"
        message="You have successfully updated the contact information."
        opened={store.isOpenSuccessAlert === ModalName.Contacts}
        onClose={() => {
          store.setSuccessAlert("");
          store.setViewRecord(true);
        }}
      />

      <EditEducationalAttainmentModal form={educationalForm} />
      <UpdateEducationalConfirmation form={educationalForm} />
      <SuccessAlert
        title="Successfully Updated"
        message="You have successfully updated the educational attainment information."
        opened={store.isOpenSuccessAlert === ModalName.Educational}
        onClose={() => {
          store.setSuccessAlert("");
          store.setViewRecord(true);
        }}
      />

      <EditEmploymentHistoryModal form={employmentHistoryForm} />
      <UpdateEmploymentHistoryConfirmation form={employmentHistoryForm} />
      <SuccessAlert
        title="Successfully Updated"
        message="You have successfully updated the employment history information."
        opened={store.isOpenSuccessAlert === ModalName.EmploymentHistories}
        onClose={() => {
          store.setSuccessAlert("");
          store.setViewRecord(true);
        }}
      />

      <EditRequirementModal
        form={requirementsForm}
        existingFile={profileItem?.recordInformation.requirements?.fileAttachment ?? ""}
      />

      <SuccessAlert
        title="Successfully Updated"
        message="You have successfully updated the 201 files information."
        opened={store.isOpenSuccessAlert === ModalName.Requirements}
        onClose={() => {
          store.setSuccessAlert("");
          store.setViewRecord(true);
        }}
      />

      <SuccessAlert
        title="Successfully Added!"
        message="You have successfully added a new employee."
        opened={store.isOpenSuccessAlert === ModalName.NewEmployeeSave}
        onClose={() => {
          store.setSuccessAlert("");
          store.setSelectedEmployeeId(store.newEmployeeId);
          store.setViewRecord(true);
        }}
      />
    </>
  );
}
