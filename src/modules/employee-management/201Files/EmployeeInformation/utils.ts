import { useBranchStore } from "@shared/api/lookups/branch";
import { EMPLOYEEPROFILETAB, EMPLOYMENTRECORDTAB } from "./assets/enum";
import { EMProfileByIdResponse } from "./models/response/emProfileById.types";
import { useFiles201Store } from "./store";
import { useCompanyListStore } from "@shared/modules/store/CompanyListStore";

export const inputStyle = {
  input: "text-[var(--dark-gray)]",
};

export interface FieldCheck {
  label: string;
  filled: boolean;
}

export interface TabCompleteness {
  tab: string;
  label: string;
  fields: FieldCheck[];
  filledCount: number;
  totalCount: number;
  percentage: number;
  missingFields: string[];
}

type FieldRule = {
  label: string;
  value: (data: EMProfileByIdResponse) => unknown;
  type?: "date";
};

type TabConfig = {
  label: string;
  fields: FieldRule[];
};

function isBlank(value: unknown): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value === "string") return value.trim() === "";
  if (typeof value === "number") return value === 0;
  if (Array.isArray(value)) return value.length === 0;
  return false;
}

function isDefaultDate(value: unknown): boolean {
  if (typeof value !== "string" || !value) return true;
  return value.startsWith("1900-01-01");
}

function isFilled(rule: FieldRule, data: EMProfileByIdResponse): boolean {
  const value = rule.value(data);
  return rule.type === "date" ? !isDefaultDate(value) : !isBlank(value);
}

const PROFILE_TABS: Record<string, TabConfig> = {
  [EMPLOYEEPROFILETAB.PI]: {
    label: "Personal",
    fields: [
      { label: "Gender", value: (data) => data.personalInformation.gender?.name },
      { label: "Date of birth", value: (data) => data.personalInformation.birthDate, type: "date" },
      { label: "Place of birth", value: (data) => data.personalInformation.birthPlace },
      { label: "Civil status", value: (data) => data.personalInformation.civilStatus?.name },
      { label: "Citizenship", value: (data) => data.personalInformation.citizenship?.name },
      { label: "Religion", value: (data) => data.personalInformation.religion?.name },
      { label: "Blood type", value: (data) => data.personalInformation.bloodType?.name },
      { label: "Weight", value: (data) => data.personalInformation.weight },
      { label: "Height", value: (data) => data.personalInformation.height },
      { label: "Mobile no.", value: (data) => data.personalInformation.contact.mobileNo },
      { label: "Home phone no.", value: (data) => data.personalInformation.contact.telephoneNo },
      { label: "Email address", value: (data) => data.personalInformation.contact.email },
      { label: "Present address", value: (data) => data.personalInformation.address.home },
      { label: "Present zip code", value: (data) => data.personalInformation.address.homeZipCode?.name },
      { label: "Permanent address", value: (data) => data.personalInformation.address.provincial },
    ],
  },

  [EMPLOYEEPROFILETAB.ID]: {
    label: "Identifications",
    fields: [
      { label: "SSS no.", value: (data) => data.personalInformation.identification.sssNo },
      { label: "HDMF no.", value: (data) => data.personalInformation.identification.hdmfNo },
      { label: "PhilHealth no.", value: (data) => data.personalInformation.identification.phicNo },
      { label: "TIN no.", value: (data) => data.personalInformation.identification.tinNo },
      { label: "Driver's license", value: (data) => data.personalInformation.identification.driversLicenseNo },
      { label: "GSIS no.", value: (data) => data.personalInformation.identification.gsisNo },
      { label: "Passport no.", value: (data) => data.personalInformation.identification.passportNo },
      { label: "RDO code", value: (data) => data.personalInformation.identification.rdoCode },
    ],
  },

  [EMPLOYEEPROFILETAB.FAM]: {
    label: "Family",
    fields: [
      { label: "Spouse name", value: (data) => data.personalInformation.familyInformation.spouseName },
      {
        label: "Spouse birthdate",
        value: (data) => data.personalInformation.familyInformation.spouseBirthDate,
        type: "date",
      },
      { label: "Spouse occupation", value: (data) => data.personalInformation.familyInformation.spouseOccupation },
      { label: "Spouse employer", value: (data) => data.personalInformation.familyInformation.spouseEmployer },
      { label: "Father name", value: (data) => data.personalInformation.familyInformation.fatherName },
      {
        label: "Father birthdate",
        value: (data) => data.personalInformation.familyInformation.fatherBirthDate,
        type: "date",
      },
      { label: "Father occupation", value: (data) => data.personalInformation.familyInformation.fatherOccupation },
      { label: "Mother name", value: (data) => data.personalInformation.familyInformation.motherName },
      {
        label: "Mother birthdate",
        value: (data) => data.personalInformation.familyInformation.motherBirthDate,
        type: "date",
      },
      { label: "Mother occupation", value: (data) => data.personalInformation.familyInformation.motherOccupation },
      { label: "Dependents", value: (data) => data.personalInformation.dependents },
    ],
  },

  [EMPLOYEEPROFILETAB.CON]: {
    label: "Contacts",
    fields: [{ label: "Contact persons", value: (data) => data.personalInformation.contactPersons }],
  },

  [EMPLOYEEPROFILETAB.EDA]: {
    label: "Educational Attainment",
    fields: [{ label: "Educational records", value: (data) => data.personalInformation.educationalAttainments }],
  },

  [EMPLOYEEPROFILETAB.EMP]: {
    label: "Employment History",
    fields: [{ label: "Employment records", value: (data) => data.personalInformation.employmentHistory }],
  },
};

const RECORD_TABS: Record<string, TabConfig> = {
  [EMPLOYMENTRECORDTAB.JI]: {
    label: "Job Information",
    fields: [
      { label: "Branch", value: (data) => data.recordInformation.workInformation.company.branch?.name },
      { label: "Division", value: (data) => data.recordInformation.workInformation.company.division?.name },
      { label: "Section", value: (data) => data.recordInformation.workInformation.company.section?.name },
      { label: "Position", value: (data) => data.recordInformation.workInformation.company.position?.name },
      { label: "Department", value: (data) => data.recordInformation.workInformation.company.department?.name },
      { label: "Designation", value: (data) => data.recordInformation.workInformation.company.designation?.name },
      { label: "Employer type", value: (data) => data.recordInformation.workInformation.employerType?.name },
      { label: "Union", value: (data) => data.recordInformation.workInformation.union?.name },
      { label: "Payroll group", value: (data) => data.recordInformation.payrollInformation?.payrollGroup?.name },
      { label: "Date start", value: (data) => data.recordInformation.workInformation.dateStart, type: "date" },
      { label: "Employment status", value: (data) => data.recordInformation.workInformation.employmentStatus?.name },
    ],
  },

  [EMPLOYMENTRECORDTAB.TK]: {
    label: "Timekeeping",
    fields: [
      { label: "Time option", value: (data) => data.recordInformation.timekeepingInformation?.timeOption?.name },
      {
        label: "Grace period",
        value: (data) => data.recordInformation.timekeepingInformation?.timeOption?.frequency?.name,
      },
      {
        label: "Schedule set",
        value: (data) => data.recordInformation.timekeepingInformation?.scheduleInformation?.length,
      },
      {
        label: "Rest days set",
        value: (data) =>
          data.recordInformation.timekeepingInformation?.scheduleInformation?.some(
            (schedule) => schedule.schedule.isRestDay
          ),
      },
    ],
  },

  [EMPLOYMENTRECORDTAB.PR]: {
    label: "Payroll",
    fields: [
      { label: "Payment scheme", value: (data) => data.recordInformation.payrollInformation?.paymentScheme?.name },
      {
        label: "Payment frequency",
        value: (data) => data.recordInformation.payrollInformation?.paymentFrequency?.name,
      },
      { label: "Tax exemption", value: (data) => data.recordInformation.payrollInformation?.taxExemption?.name },
      {
        label: "Payroll parameter",
        value: (data) => data.recordInformation.payrollInformation?.payrollParameter?.name,
      },
      {
        label: "Currency",
        value: (data) => data.recordInformation.payrollInformation?.salaryInformation?.currency?.name,
      },
      { label: "Bank", value: (data) => data.recordInformation.payrollInformation?.bank?.name },
      { label: "Account type", value: (data) => data.recordInformation.payrollInformation?.bankAccountType?.name },
      { label: "Account no.", value: (data) => data.recordInformation.payrollInformation?.bankAccountType?.accountNo },
      { label: "Payment mode", value: (data) => data.recordInformation.payrollInformation?.paymentMode?.name },
      {
        label: "Monthly salary",
        value: (data) => data.recordInformation.payrollInformation?.salaryInformation?.monthly,
      },
    ],
  },

  [EMPLOYMENTRECORDTAB.AF]: {
    label: "Additional Files",
    fields: [
      {
        label: "File attachments",
        value: (data) => {
          try {
            const parsed = JSON.parse(data.recordInformation.requirements?.fileAttachment ?? "[]");
            return Array.isArray(parsed) && parsed.length > 0 ? parsed : null;
          } catch {
            return null;
          }
        },
      },
      { label: "Other information", value: (data) => data.recordInformation.otherInformation },
    ],
  },
};

function computeTab(tabKey: string, config: TabConfig, data: EMProfileByIdResponse): TabCompleteness {
  const fields = config.fields.map((rule) => ({
    label: rule.label,
    filled: isFilled(rule, data),
  }));

  const filledCount = fields.filter((field) => field.filled).length;
  const totalCount = fields.length;
  const percentage = totalCount === 0 ? 100 : Math.round((filledCount / totalCount) * 100);
  const missingFields = fields.filter((field) => !field.filled).map((field) => field.label);

  return { tab: tabKey, label: config.label, fields, filledCount, totalCount, percentage, missingFields };
}

export function getProfileTabsCompleteness(data: EMProfileByIdResponse): TabCompleteness[] {
  return Object.entries(PROFILE_TABS).map(([key, config]) => computeTab(key, config, data));
}

export function getRecordTabsCompleteness(data: EMProfileByIdResponse): TabCompleteness[] {
  return Object.entries(RECORD_TABS).map(([key, config]) => computeTab(key, config, data));
}

export function getAllTabsCompleteness(data: EMProfileByIdResponse): TabCompleteness[] {
  return [...getProfileTabsCompleteness(data), ...getRecordTabsCompleteness(data)];
}

export function getOverallCompleteness(data: EMProfileByIdResponse): number {
  const allTabs = getAllTabsCompleteness(data);
  const totalFields = allTabs.reduce((sum, tab) => sum + tab.totalCount, 0);
  const filledFields = allTabs.reduce((sum, tab) => sum + tab.filledCount, 0);
  return totalFields === 0 ? 100 : Math.round((filledFields / totalFields) * 100);
}

export function getTabCompleteness(data: EMProfileByIdResponse, tabKey: string): TabCompleteness | undefined {
  const allConfigs = { ...PROFILE_TABS, ...RECORD_TABS };
  const config = allConfigs[tabKey];
  return config ? computeTab(tabKey, config, data) : undefined;
}

export const useResetRecords = () => {
  const store = useFiles201Store();
  const { setCompany, setSelectedCompanyRecords } = useCompanyListStore();
  const { setSelectedBranches } = useBranchStore();

  const resetRecords = () => {
    store.setSelectedBranchRecord([]);
    store.setSelectedDivisionRecord([]);
    store.setSelectedDepartmentRecord([]);
    store.setSelectedSectionRecord([]);
    store.setSelectedPositionLevelRecord([]);
    store.setSelectedDesignationRecord([]);
    setSelectedCompanyRecords([]);
    setSelectedBranches([]);
    setCompany({ id: 0, name: "" });
  };

  return { resetRecords };
};
