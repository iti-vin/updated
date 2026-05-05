import { Employee } from "@shared/api/lookups/employee";
import { fetchProfileById, ProfileResponse } from "@shared/api/lookups/profile";

export interface CreateUpdateMovement {
  movements: Movements[];
}

interface Movements {
  employeeId: number;
  employeeCode: string;
  employeeName: string;
  movementType: MovementType[];
}

interface MovementType {
  movementTypeId: number;
  movementType: string;
  dateEffectivity: string;
  reason: string;
  oldValue: string;
  newValue: string;
}

const MovementType: MovementType = {
  movementTypeId: 0,
  movementType: "",
  dateEffectivity: "",
  reason: "",
  oldValue: "",
  newValue: "",
};

const Movements: Movements = {
  employeeId: 0,
  employeeCode: "",
  employeeName: "",
  movementType: [MovementType],
};

export const CreateUpdateMovementValues = {
  movements: [Movements],
};

// Old and New Values
export interface EmployeeMovementGenInfoOldVal {
  ID_EmploymentStatus: number;
  Name_EmploymentStatus: string;

  ID_EmployerType: number;
  Name_EmployerType: string;

  ID_Branch: number;
  Name_Branch: string;

  ID_Division: number;
  Name_Division: string;

  ID_Department: number;
  Name_Department: string;

  ID_TimeOption: string;
  Name_TimeOption: string;

  ID_GracePeriod: string;
  Name_GracePeriod: string;

  Minutes: number;

  ID_Section: number;
  Name_Section: string;

  ID_PositionLevel: number;
  Name_PositionLevel: string;

  ID_Designation: number;
  Name_Designation: string;

  ID_PayrollParameter: number;
  Code_PayrollParameter: string;
  Name_PayrollParameter: string;

  DateStart: string;
  DateReg: string;
  DateEnd: string;

  ID_Employee: number;
  ID_Company: number;
  ID: number;

  ID_PaymentScheme: number;
  Name_PaymentScheme: string;

  ID_PaymentFrequency: number;
  Name_PaymentFrequency: string;

  ID_TaxExemption: number;
  Name_TaxExemption: string;

  MonthlyRate: string;
  IsHoldSalary: boolean;

  DailyRate: string;
  OnHoldReason: string;

  HourlyRate: string;
  Hold: number;
}

export interface EmployeeMovementOldValue {
  EmployeeMovementGenInfoOldVal: EmployeeMovementGenInfoOldVal;
  EmployeeMovementBenefitsOldVal: Record<string, unknown>;
}

export const mapProfileToOldValue = (
  profile: ProfileResponse,
  overrides?: Partial<EmployeeMovementGenInfoOldVal>
): EmployeeMovementOldValue => {
  const base: EmployeeMovementGenInfoOldVal = {
    ID_EmploymentStatus: profile.recordInformation.workInformation.employmentStatus?.id ?? 0,
    Name_EmploymentStatus: profile.recordInformation.workInformation.employmentStatus?.name ?? "",

    ID_EmployerType: profile.recordInformation.workInformation.employerType?.id ?? 0,
    Name_EmployerType: profile.recordInformation.workInformation.employerType?.name ?? "",

    ID_Branch: profile.recordInformation.workInformation.company.branch?.id ?? 0,
    Name_Branch: profile.recordInformation.workInformation.company.branch?.name ?? "",

    ID_Division: profile.recordInformation.workInformation.company.division?.id ?? 0,
    Name_Division: profile.recordInformation.workInformation.company.division?.name ?? "",

    ID_Department: profile.recordInformation.workInformation.company.department?.id ?? 0,
    Name_Department: profile.recordInformation.workInformation.company.department?.name ?? "",

    ID_TimeOption: profile.recordInformation.timekeepingInformation.timeOption?.id?.toString() ?? "0",
    Name_TimeOption: profile.recordInformation.timekeepingInformation.timeOption?.name ?? "",

    ID_GracePeriod: "",
    Name_GracePeriod: "",

    Minutes: profile.recordInformation.timekeepingInformation.timeOption?.minutes ?? 0,

    ID_Section: profile.recordInformation.workInformation.company.section?.id ?? 0,
    Name_Section: profile.recordInformation.workInformation.company.section?.name ?? "",

    ID_PositionLevel: profile.recordInformation.workInformation.company.position?.id ?? 0,
    Name_PositionLevel: profile.recordInformation.workInformation.company.position?.name ?? "",

    ID_Designation: profile.recordInformation.workInformation.company.designation?.id ?? 0,
    Name_Designation: profile.recordInformation.workInformation.company.designation?.name ?? "",

    ID_PayrollParameter: profile.recordInformation.payrollInformation.payrollParameter?.id ?? 0,
    Code_PayrollParameter: profile.recordInformation.payrollInformation.payrollParameter?.code ?? "",
    Name_PayrollParameter: profile.recordInformation.payrollInformation.payrollParameter?.name ?? "",

    DateStart: profile.recordInformation.workInformation.dateStart ?? "",
    DateReg: profile.recordInformation.workInformation.dateRegularize ?? "",
    DateEnd: profile.recordInformation.workInformation.dateEnd ?? "",

    ID_Employee: profile.id ?? 0,
    ID_Company: profile.recordInformation.workInformation.company.id ?? 0,
    ID: profile.id ?? 0,

    ID_PaymentScheme: profile.recordInformation.payrollInformation.paymentScheme?.id ?? 0,
    Name_PaymentScheme: profile.recordInformation.payrollInformation.paymentScheme?.name ?? "",

    ID_PaymentFrequency: profile.recordInformation.payrollInformation.paymentFrequency?.id ?? 0,
    Name_PaymentFrequency: profile.recordInformation.payrollInformation.paymentFrequency?.name ?? "",

    ID_TaxExemption: profile.recordInformation.payrollInformation.taxExemption?.id ?? 0,
    Name_TaxExemption: profile.recordInformation.payrollInformation.taxExemption?.name ?? "",

    MonthlyRate: String(profile.recordInformation.payrollInformation.salaryInformation.monthly ?? 0),
    IsHoldSalary: profile.recordInformation.payrollInformation.isHoldSalary ?? 0,

    DailyRate: String(profile.recordInformation.payrollInformation.salaryInformation.daily ?? 0),
    OnHoldReason: "",

    HourlyRate: String(profile.recordInformation.payrollInformation.salaryInformation.hourly ?? 0),
    Hold: 0,
  };

  return {
    EmployeeMovementGenInfoOldVal: {
      ...base,
      ...overrides, // 🔥 allows inline editing
    },
    EmployeeMovementBenefitsOldVal: {},
  };
};

export const buildOldValues = async (employees: Employee[]) => {
  const results = await Promise.all(
    employees.map(async (emp) => {
      const profile = await fetchProfileById(emp.id!);

      return {
        employeeId: emp.id!,
        profile,
        oldValue: mapProfileToOldValue(profile),
      };
    })
  );

  return Object.fromEntries(results.map((r) => [r.employeeId, r]));
};
