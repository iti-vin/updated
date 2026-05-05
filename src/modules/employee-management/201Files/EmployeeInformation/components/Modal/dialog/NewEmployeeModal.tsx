import { DatePickerInput, Modal, Select } from "@shared/components";
import { Divider, Flex, Stack, Text } from "@mantine/core";
import { FormGroup, TextInput } from "@shared/components";
import { FieldType } from "@shared/components/input-fields/text-input";
import ModalFooterButton from "@shared/ui/modals/footer";
import { useFiles201Store } from "../../../store";
import { ModalName } from "../../../constant";
import { placeholder } from "shared/assets/data/placeholder.json";
import { sectionTitle } from "shared/assets/data/employee-information.json";
import { useEmploymentRecordNewForm } from "@shared/hooks/useForm/EmploymentRecordsNew";
import { employmentStatusArray, resolveLookupName, toTitleCase } from "@shared/utils/sharedUtils";
import { CompanyListModal } from "@shared/modules/CompanyListModal";
import { CompanyItems } from "@shared/api/lookups/companyList";
import { useCompanyListStore } from "@shared/modules/store/CompanyListStore";
import { BranchListModal } from "@shared/modules/maintenance/Branches";
import { BranchItems, useBranchStore } from "@shared/api/lookups/branch";
import { useState } from "react";
import DepartmentListModal from "@shared/modules/maintenance/Departments";
import DivisionListModal from "@shared/modules/maintenance/Divisions";
import SectionListModal from "@shared/modules/maintenance/SectionListModal";
import PositionLevelListModal from "@shared/modules/maintenance/PositionLevelListModal";
import DesignationListModal from "@shared/modules/maintenance/DesignationListModal";
import { Department } from "@shared/api/lookups/department";
import { DivisionItems } from "@shared/api/lookups/division";
import ErrorNotification from "@shared/components/error-toast";
import { SectionItems } from "@shared/api/lookups/section";
import { DesignationItems } from "@shared/api/lookups/designation";
import { PositionGroupItems } from "@shared/api/lookups/positionGroup";
import { DiscardConfirmation } from "../confirmation";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { useProfileQuery } from "@shared/api/lookups";

function FormGroupTitle({ label }: { label: string }) {
  return <Text className="text-[var(--dark-gray)]" children={label} />;
}

interface Props {
  form: ReturnType<typeof useEmploymentRecordNewForm>;
}

export function NewEmployeeModal({ form }: Props) {
  const store = useFiles201Store();

  const { setCompany, selectedCompanyRecords, setSelectedCompanyRecords } = useCompanyListStore();
  const { setSelectedBranch, selectedBranches, setSelectedBranches } = useBranchStore();

  const [openCompanyList, setOpenCompanyList] = useState(false);
  const [openBranch, setOpenBranch] = useState(false);
  const [openDivision, setOpenDivision] = useState(false);
  const [openDepartment, setOpenDepartment] = useState(false);
  const [openSection, setOpenSection] = useState(false);
  const [openPositionLevel, setOpenPositionLevel] = useState(false);
  const [openDesignation, setOpenDesignation] = useState(false);

  const onHandleSelectBranch = (items: BranchItems[]) => {
    store.setSelectedBranchRecord(items);
    setSelectedBranches(items);
    setSelectedBranch(items.map((item) => ({ id: item.id, name: item.code })));
    form.setFieldValue("Organization.Branch.Id", items[0]?.id ?? "");
    form.setFieldValue("Organization.Branch.Name", items[0]?.name ?? "");
    form.setFieldValue("Organization.Branch.Code", items[0]?.code ?? "");
    setOpenBranch(false);
  };

  const onHandleSelectDivision = (items: DivisionItems[]) => {
    store.setSelectedDivisionRecord(items);
    form.setFieldValue("Organization.Division.Id", items[0]?.id ?? "");
    form.setFieldValue("Organization.Division.Name", items[0]?.name ?? "");
    form.setFieldValue("Organization.Division.Code", items[0]?.code ?? "");
    setOpenDivision(false);
  };

  const onHandleSelectDepartment = (items: Department[]) => {
    store.setSelectedDepartmentRecord(items);
    form.setFieldValue("Organization.Department.Id", items[0]?.id ?? "");
    form.setFieldValue("Organization.Department.Name", items[0]?.name ?? "");
    form.setFieldValue("Organization.Department.Code", items[0]?.code ?? "");

    setOpenDepartment(false);
  };

  const onHandleSelectSection = (items: SectionItems[]) => {
    store.setSelectedSectionRecord(items);
    form.setFieldValue("Organization.Section.Id", items[0]?.id ?? "");
    form.setFieldValue("Organization.Section.Name", items[0]?.name ?? "");
    form.setFieldValue("Organization.Section.Code", items[0]?.code ?? "");
    setOpenSection(false);
  };

  const onHandleSelectPositionLevel = (items: PositionGroupItems[]) => {
    store.setSelectedPositionLevelRecord(items);
    form.setFieldValue("Organization.Position.Id", items[0]?.id ?? "");
    form.setFieldValue("Organization.Position.Name", items[0]?.name ?? "");
    form.setFieldValue("Organization.Position.Code", items[0]?.code ?? "");
    setOpenPositionLevel(false);
  };

  const onHandleSelectDesignation = (items: DesignationItems[]) => {
    store.setSelectedDesignationRecord(items);
    form.setFieldValue("Organization.Designation.Id", items[0]?.id ?? "");
    form.setFieldValue("Organization.Designation.Name", items[0]?.name ?? "");
    form.setFieldValue("Organization.Designation.Code", items[0]?.code ?? "");
    setOpenDesignation(false);
  };

  const handleSelectCompany = (values: CompanyItems[]) => {
    const selected = values[0];
    if (!selected) return;

    const company = {
      id: selected.id,
      name: selected.name.businessName,
      code: selected.code.generalCode,
    };

    setCompany(company);
    setOpenCompanyList(false);

    form.setFieldValue("Organization.Company", {
      Id: company.id,
      Name: company.name,
      Code: company.code,
    });
  };
  const openedModal = store.openDialog === ModalName.NewEmployee;

  const handleClose = () => {
    if (form.isDirty()) {
      store.setDiscardConfirmation(ModalName.NewEmployee);
      return;
    }
    store.setDialog("");
    store.setError("");
  };

  const { data: profile } = useProfileQuery();

  const handleSubmit = (values: typeof form.values) => {
    const formData = new FormData();

    appendFormData(formData, {
      ...values,
      Guid: profile?.guid ?? "",

      EmploymentStatus: {
        Id: form.values.EmploymentStatus.Id,
        Name: resolveLookupName(employmentStatusArray, form.values.EmploymentStatus.Id),
      },
      Organization: {
        Branch: {
          Id: form.values.Organization.Branch.Id,
          Name: form.values.Organization.Branch.Name,
          Code: form.values.Organization.Branch.Code,
        },
        Company: {
          Id: form.values.Organization.Company.Id,
          Name: form.values.Organization.Company.Name,
          Code: form.values.Organization.Company.Code,
        },
        Department: {
          Id: form.values.Organization.Department.Id,
          Name: form.values.Organization.Department.Name,
          Code: form.values.Organization.Department.Code,
        },

        Designation: {
          Id: form.values.Organization.Designation.Id,
          Name: form.values.Organization.Designation.Name,
          Code: form.values.Organization.Designation.Code,
        },
        Division: {
          Id: form.values.Organization.Division.Id,
          Name: form.values.Organization.Division.Name,
          Code: form.values.Organization.Division.Code,
        },

        Position: {
          Id: form.values.Organization.Position.Id,
          Name: form.values.Organization.Position.Name,
          Code: form.values.Organization.Position.Code,
        },
        Section: {
          Id: form.values.Organization.Section.Id,
          Name: form.values.Organization.Section.Name,
          Code: form.values.Organization.Section.Code,
        },
      },
    });

    store.setFormData(formData);

    store.setDialog("");
    store.setConfirmation(ModalName.EmployeeSetupConfirmation);
  };

  const formId = "new-employee-modal";
  return (
    <Modal
      opened={openedModal}
      onClose={handleClose}
      header="New Employee"
      formProps={{ id: formId, onSubmit: form.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton handleClose={handleClose} labelSubmit="Continue" formId={formId} />}
      children={
        <Stack>
          <ErrorNotification errors={store.error} />
          <Stack>
            <FormGroupTitle label={sectionTitle.personal} />
            <FormGroup>
              <TextInput
                withAsterisk
                label={placeholder.lastName.label}
                placeholder={placeholder.lastName.placeholder}
                key={form.key("Name.LastName")}
                {...form.getInputProps("Name.LastName")}
              />
              <TextInput
                withAsterisk
                label={placeholder.firstName.label}
                placeholder={placeholder.firstName.placeholder}
                key={form.key("Name.FirstName")}
                {...form.getInputProps("Name.FirstName")}
              />
              <TextInput
                label={placeholder.middleName.label}
                placeholder={placeholder.middleName.placeholder}
                key={form.key("Name.MiddleName")}
                {...form.getInputProps("Name.MiddleName")}
              />
              <TextInput
                label={placeholder.suffix.label}
                placeholder={placeholder.suffix.placeholder}
                key={form.key("Name.Suffix")}
                {...form.getInputProps("Name.Suffix")}
              />
            </FormGroup>
          </Stack>

          <Divider />

          <Stack>
            <FormGroupTitle label={sectionTitle.job} />

            <FormGroup>
              <TextInput
                withAsterisk
                label={placeholder.employeeCode.label}
                placeholder={placeholder.employeeCode.placeholder}
                key={form.key("Code")}
                {...form.getInputProps("Code")}
              />
              <Select
                label={placeholder.employeeStatus.label}
                placeholder={placeholder.employeeStatus.placeholder}
                allowDeselect={false}
                data={employmentStatusArray}
                {...form.getInputProps("EmploymentStatus.Id")}
                value={String(form.values.EmploymentStatus.Id || "")}
                key={form.key("EmploymentStatus.Id")}
              />
            </FormGroup>

            <FormGroup>
              <DatePickerInput
                label={placeholder.startDate.label}
                placeholder={placeholder.startDate.placeholder}
                value={form.values.StartDate}
                setValue={(iso) => form.setFieldValue("StartDate", iso!)}
                error={form.errors.StartDate}
              />
              <TextInput
                withAsterisk
                label={placeholder.company.label}
                placeholder={placeholder.company.placeholder}
                {...form.getInputProps("Organization.Company.Id")}
                key={form.key("Organization.Company.Id")}
                type={FieldType.LookUp}
                onClickLookUp={() => setOpenCompanyList(true)}
                value={form.values.Organization.Company.Name}
              />
            </FormGroup>

            <FormGroup>
              <TextInput
                withAsterisk
                label={placeholder.branch.label}
                placeholder={placeholder.branch.placeholder}
                key={form.key("Organization.Branch.Id")}
                type={FieldType.LookUp}
                onClickLookUp={() => setOpenBranch(true)}
                value={toTitleCase(form.values.Organization.Branch.Name ?? form.values.Organization.Branch.Id)}
                error={form.errors["Organization.Branch.Id"]}
              />
              <TextInput
                withAsterisk
                label="Division"
                placeholder="Select division"
                type={FieldType.LookUp}
                onClickLookUp={() => setOpenDivision(true)}
                value={toTitleCase(form.values.Organization.Division?.Name ?? "")}
                error={form.errors["Organization.Division.Id"]}
              />
            </FormGroup>

            <FormGroup>
              <TextInput
                withAsterisk
                label="Department"
                placeholder="Select department"
                type={FieldType.LookUp}
                onClickLookUp={() => setOpenDepartment(true)}
                value={toTitleCase(form.values.Organization.Department?.Name ?? "")}
                error={form.errors["Organization.Department.Id"]}
              />
              <TextInput
                withAsterisk
                label="Section"
                placeholder="Select section"
                type={FieldType.LookUp}
                onClickLookUp={() => setOpenSection(true)}
                value={toTitleCase(form.values.Organization.Section?.Name ?? "")}
                error={form.errors["Organization.Section.Id"]}
              />
            </FormGroup>

            <FormGroup>
              <TextInput
                withAsterisk
                label="Position Level"
                placeholder="Select position level"
                type={FieldType.LookUp}
                onClickLookUp={() => setOpenPositionLevel(true)}
                value={toTitleCase(form.values.Organization.Position.Name ?? "")}
                error={form.errors["Organization.PositionLevel.Id"]}
              />
              <TextInput
                withAsterisk
                label="Designation"
                placeholder="Select designation"
                type={FieldType.LookUp}
                onClickLookUp={() => setOpenDesignation(true)}
                value={toTitleCase(form.values.Organization.Designation?.Name ?? "")}
                error={form.errors["Organization.Designation.Id"]}
              />
            </FormGroup>

            <Flex className="w-1/2 pr-2">
              <TextInput
                withAsterisk
                label="Access Number"
                placeholder="Enter access number"
                {...form.getInputProps("AccessNo")}
              />
            </Flex>
          </Stack>

          <CompanyListModal
            opened={openCompanyList}
            onClose={() => setOpenCompanyList(false)}
            onSelectedRecordsChange={handleSelectCompany}
            selectedCompanyRecords={selectedCompanyRecords}
            setSelectedCompanyRecords={setSelectedCompanyRecords!}
          />

          <BranchListModal
            opened={openBranch}
            onClose={() => setOpenBranch(false)}
            selectedBranches={selectedBranches}
            setSelectedBranches={setSelectedBranches}
            onSelect={onHandleSelectBranch}
          />

          <DivisionListModal
            opened={openDivision}
            onClose={() => setOpenDivision(false)}
            selectedDivisions={store.selectedDivisionRecord}
            setSelectedDivisions={store.setSelectedDivisionRecord}
            onSelectRecords={onHandleSelectDivision}
          />

          <DepartmentListModal
            opened={openDepartment}
            onClose={() => setOpenDepartment(false)}
            selectedDepartments={store.selectedDepartmentRecord}
            setSelectedDepartments={store.setSelectedDepartmentRecord}
            onSelectRecords={onHandleSelectDepartment}
          />

          <SectionListModal
            opened={openSection}
            onClose={() => setOpenSection(false)}
            selectedSection={store.selectedSectionRecord}
            setSelectedSection={store.setSelectedSectionRecord}
            onSelectRecords={onHandleSelectSection}
          />

          <PositionLevelListModal
            opened={openPositionLevel}
            onClose={() => setOpenPositionLevel(false)}
            selectedPositionLevel={store.selectedPositionLevelRecord}
            setSelectedPositionLevel={store.setSelectedPositionLevelRecord}
            onSelectRecords={onHandleSelectPositionLevel}
          />

          <DesignationListModal
            opened={openDesignation}
            onClose={() => setOpenDesignation(false)}
            selectedDesignation={store.selectedDesignationRecord}
            setSelectedDesignation={store.setSelectedDesignationRecord}
            onSelectRecords={onHandleSelectDesignation}
          />

          <DiscardConfirmation
            opened={store.isOpenDiscardConfirmation === ModalName.NewEmployee}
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
