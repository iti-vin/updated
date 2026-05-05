import { create } from "zustand";
import { EmploymentRecordResponse, employmentRecordValues } from "./models/response/employmentRecord";
import { ERJobInfoFormProps, erJobInfoFormValues } from "@shared/hooks/useForm/ERJobInfo";
import { SchedulePayloadItem } from "@shared/hooks/useForm/ERTimekeeping";
import { SchedulesItems } from "@/modules/menu/ChangeSchedule/assets/Types";
import { ERPayrollFormProps, erPayrollFormValues } from "@shared/hooks/useForm/ERPayroll";
import { ERTeamItems, erTeamItemValues, erTemasFormValues } from "@shared/hooks/useForm/ERTeams";
import { Department } from "@shared/api/lookups/department";
import { DivisionItems } from "@shared/api/lookups/division";
import { EPInformationProps, epInformationValues } from "@shared/hooks/useForm/EPInformation";
import { CurrencyItems, currencyItemValues } from "@shared/api/lookups/currency";
import { PaymentModeItems, paymentModeItemValues } from "@shared/api/lookups/paymentModes";
import { AccountTypeItems, accountTypeItemValues } from "@shared/api/lookups/accountTypes";
import { BankItems, bankItemValues } from "@shared/api/lookups/banks";
import { ERBasicInformationFormProps, erBasicInformationFormValues } from "@shared/hooks/useForm/ERBasicInformation";
import { ERAddressFormProps, erAddressFormValues } from "@shared/hooks/useForm/ERAddress";
import { ERIdentificationFormProps, erIdentificationFormValues } from "@shared/hooks/useForm/ERIdentification";
import { ERFamilyFormProps, erFamilyFormValue } from "@shared/hooks/useForm/ERFamily";
import { ERContactFormProps, erContactFormValues } from "@shared/hooks/useForm/ERContacts";
import { ERDependentFormProps, erDependentsFormValues } from "@shared/hooks/useForm/ERDependents";
import { EREducationalFormProps, erEducationalFormValues } from "@shared/hooks/useForm/EREducational";
import {
  EREmploymentHistoryFormProps,
  erEmploymentHistoryFormValues,
} from "@shared/hooks/useForm/EREmploymentHistories";
import { ERRequirementFormProps, erRequirementFormValues } from "@shared/hooks/useForm/ERRequirements";
import { PageSortingState } from "@shared/assets/types/Global";
import { SectionItems } from "@shared/api/lookups/section";
import { PositionGroupItems } from "@shared/api/lookups/positionGroup";
import { DesignationItems } from "@shared/api/lookups/designation";
import { BranchItems } from "@shared/api/lookups/branch";
import { employmentRecordNewValues, EmploymentRecordsNewPayload } from "@shared/hooks/useForm/EmploymentRecordsNew";
import { EMProfileByIdResponse } from "./models/response/emProfileById.types";

interface Props {
  // Data
  viewItems: EmploymentRecordResponse;
  setViewItems(items: EmploymentRecordResponse): void;
  singleItem: any;
  setSingleItem(items: any): void;

  // States
  activeTab: number;
  setActiveTab(tab: number): void;
  loading: boolean;
  setLoading(load: boolean): void;
  refresh: boolean;
  setRefresh(load: boolean): void;
  time: string;
  setTime(time: string): void;
  error: string | string[];
  setError(err: string | string[]): void;
  warning: string;
  setWarning(war: string): void;
  success: string;
  setSuccess(suc: string): void;
  page: number;
  setPage(page: number): void;

  //--- Params
  storedFilters: Record<string, any>;
  setStoredFilters(filters: Record<string, any>): void;
  storedPage: Record<string, any>;
  setStoredPage(page: Record<string, any>): void;
  sorting: PageSortingState;
  setSorting: (newValues: Partial<PageSortingState>) => void;

  formData: FormData;
  setFormData(request: FormData): void;

  isOpenViewRecord: boolean;
  setViewRecord: (modal: boolean) => void;

  isOpenDiscardConfirmation: string;
  setDiscardConfirmation: (modal: string) => void;

  isOpenSuccessAlert: string;
  setSuccessAlert: (modal: string) => void;

  isOpenEditEmployeeDetails: boolean;
  setEditEmployeeDetails: (modal: boolean) => void;
  isOpenUpdateEmployeeDetails: boolean;
  setUpdateEmployeeDetails: (modal: boolean) => void;

  isOpenEditJobInfo: boolean;
  setEditJobInfo: (modal: boolean) => void;
  isOpenUpdateJobInfo: boolean;
  setUpdateJobInfo: (modal: boolean) => void;
  requestedJobInfoData: ERJobInfoFormProps;
  setRequestedJobInfoData: (data: ERJobInfoFormProps) => void;

  isOpenEditTimekeeping: boolean;
  setEditTimekeeping: (modal: boolean) => void;
  isOpenUpdateTimekeeping: boolean;
  setUpdateTimekeeping: (modal: boolean) => void;
  requestedTimekeepingData: SchedulePayloadItem[];
  setRequestedTimekeepingData: (data: SchedulePayloadItem[]) => void;

  requestRequirementsData: ERRequirementFormProps;
  setRequestRequirementsData: (data: ERRequirementFormProps) => void;

  isOpenEditPayroll: boolean;
  setEditPayroll: (modal: boolean) => void;
  isOpenUpdatePayroll: boolean;
  setUpdatePayroll: (modal: boolean) => void;
  requestedPayrollData: ERPayrollFormProps;
  setRequestedPayrollData: (data: ERPayrollFormProps) => void;

  isOpenEditTeams: boolean;
  setEditTeams: (modal: boolean) => void;
  isOpenUpdateTeams: boolean;
  setUpdateTeams: (modal: boolean) => void;
  requestedTeamsData: ERTeamItems[];
  setRequestedTeamsData: (data: ERTeamItems[]) => void;

  isOpenEditFiles201: boolean;
  setEditFiles201: (modal: boolean) => void;
  isOpenUpdateFiles201: boolean;
  setUpdateFiles201: (modal: boolean) => void;
  requestedFiles201Data: any;
  setRequestedFiles201Data: (data: any) => void;

  isOpenEditOtherInformation: boolean;
  setEditOtherInformation: (modal: boolean) => void;
  isOpenUpdateOtherInformation: boolean;
  setUpdateOtherInformation: (modal: boolean) => void;
  requestedOtherInformationData: any;
  setRequestedOtherInformationData: (data: any) => void;

  isOpenEditInformation: boolean;
  setEditInformation: (modal: boolean) => void;
  isOpenUpdateInformation: boolean;
  setUpdateInformation: (modal: boolean) => void;
  requestedInformationData: EPInformationProps;
  setRequestedInformationData: (data: EPInformationProps) => void;

  selectedEmployeeId: number | null;
  setSelectedEmployeeId: (id: number | null) => void;

  employmentRecordItems: EmploymentRecordResponse;
  setEmploymentRecordItems: (items: EmploymentRecordResponse) => void;

  selectedScheduleRecord: SchedulesItems[];
  setSelectedScheduleRecord: (selectedRecords: SchedulesItems[]) => void;

  isOpenDepartmentList: boolean;
  setDepartmentList: (modal: boolean) => void;
  selectedDepartmentRecord: Department[];
  setSelectedDepartmentRecord: (records: Department[]) => void;

  isOpenDivisionList: boolean;
  setDivisionList: (modal: boolean) => void;
  selectedDivisionRecord: DivisionItems[];
  setSelectedDivisionRecord: (records: DivisionItems[]) => void;

  isOpenSectionList: boolean;
  setSectionList: (modal: boolean) => void;
  selectedSectionRecord: SectionItems[];
  setSelectedSectionRecord: (records: SectionItems[]) => void;

  isOpenPositionLevelList: boolean;
  setPositionLevelList: (modal: boolean) => void;
  selectedPositionLevelRecord: PositionGroupItems[];
  setSelectedPositionLevelRecord: (records: PositionGroupItems[]) => void;

  isOpenDesignationList: boolean;
  setDesignationList: (modal: boolean) => void;
  selectedDesignationRecord: DesignationItems[];
  setSelectedDesignationRecord: (records: DesignationItems[]) => void;

  isOpenBranchList: boolean;
  setBranchList: (modal: boolean) => void;
  selectedBranchRecord: BranchItems[];
  setSelectedBranchRecord: (records: BranchItems[]) => void;

  approver: { id: number; name: string };
  setApprover: (approver: { id: number; name: string }) => void;
  isOpenApprover: boolean;
  setOpenApprover: (modal: boolean) => void;

  reviewer: { id: number; name: string };
  setReviewer: (reviewer: { id: number; name: string }) => void;
  isOpenReviewer: boolean;
  setOpenReviewer: (modal: boolean) => void;

  scheduler: { id: number; name: string };
  setScheduler: (scheduler: { id: number; name: string }) => void;
  isOpenScheduler: boolean;
  setOpenScheduler: (modal: boolean) => void;

  openLookUpDialog: string;
  setLookUpDialog: (modal: string) => void;
  openDialog: string;
  setDialog: (modal: string) => void;
  openConfirmation: string;
  setConfirmation: (modal: string) => void;

  selectedCurrencyItem: CurrencyItems[];
  setSelectedCurrencyItem: (item: CurrencyItems[]) => void;
  currency: { id: number; name: string; code: string };
  setCurrency: (currency: { id: number; name: string; code: string }) => void;

  selectedPaymentModeItem: PaymentModeItems[];
  setSelectedPaymentModeItem: (item: PaymentModeItems[]) => void;
  paymentMode: { id: number; name: string; code: string | undefined };
  setPaymentMode: (paymentMode: { id: number; name: string; code: string | undefined }) => void;

  selectedAccountTypeItem: AccountTypeItems[];
  setSelectedAccountTypeItem: (item: AccountTypeItems[]) => void;
  accountType: { id: number; name: string; code: string | undefined };
  setAccountType: (accountType: { id: number; name: string; code: string | undefined }) => void;

  selectedBankItem: BankItems[];
  setSelectedBankItem: (item: BankItems[]) => void;
  bank: { id: number; name: string; code: string | undefined };
  setBank: (bank: { id: number; name: string; code: string | undefined }) => void;

  requestBasicInformationData: ERBasicInformationFormProps;
  setRequestBasicInformationData: (data: ERBasicInformationFormProps) => void;

  requestAddressData: ERAddressFormProps;
  setRequestAddressData: (data: ERAddressFormProps) => void;

  requestIdentificationData: ERIdentificationFormProps;
  setRequestIdentificationData: (data: ERIdentificationFormProps) => void;

  requestFamilyData: ERFamilyFormProps;
  setRequestFamilyData: (data: ERFamilyFormProps) => void;

  requestContactsData: ERContactFormProps;
  setRequestContactsData: (data: ERContactFormProps) => void;

  requestDependentsData: ERDependentFormProps;
  setRequestDependentsData: (data: ERDependentFormProps) => void;

  requestEducationalData: EREducationalFormProps;
  setRequestEducationalData: (data: EREducationalFormProps) => void;

  requestEmploymentHistoryData: EREmploymentHistoryFormProps;
  setRequestEmploymentHistoryData: (data: EREmploymentHistoryFormProps) => void;
  company: { id: number; name: string };
  setCompany: (company: { id: number; name: string }) => void;

  newEMRequestData: EmploymentRecordsNewPayload;
  setNewEMRequestData: (data: EmploymentRecordsNewPayload) => void;

  department: { id: number; name: string };
  setDepartment: (company: { id: number; name: string }) => void;

  branch: { id: number; name: string };
  setBranch: (company: { id: number; name: string }) => void;

  removedTeamIds: number[];
  setRemovedTeamIds: (ids: number[]) => void;

  newEmployeeId: number;
  setNewEmployeeId: (id: number) => void;
  newEmployeeData: EMProfileByIdResponse | null;
  setNewEmployeeData: (data: EMProfileByIdResponse) => void;

  openDrawer: boolean;
  setOpenDrawer: (drawer: boolean) => void;
}

export const useFiles201Store = create<Props>((set) => ({
  viewItems: employmentRecordValues,
  setViewItems: (items: EmploymentRecordResponse) => set({ viewItems: items }),
  singleItem: "",
  setSingleItem: (items: any) => set({ singleItem: items }),

  // States

  activeTab: 0,
  setActiveTab: (tab: number) => set({ activeTab: tab }),
  loading: false,
  setLoading: (load: boolean) => set({ loading: load }),
  refresh: false,
  setRefresh: (load: boolean) => set({ refresh: load }),
  time: "",
  setTime: (time: string) => set({ time: time }),
  error: "",
  setError: (err: string) => set({ error: err }),
  warning: "",
  setWarning: (war: string) => set({ warning: war }),
  success: "",
  setSuccess: (suc: string) => set({ success: suc }),
  page: 1,
  setPage: (page: number) => set({ page: page }),

  //--- Params
  storedFilters: {},
  setStoredFilters: (filter: Record<string, any>) => set({ storedFilters: filter }),
  storedPage: [],
  setStoredPage: (page: Record<string, any>) => set({ storedPage: page }),

  sorting: {
    sortBy: "",
    ascDesc: true,
    sortStatus: { columnAccessor: "", direction: "asc" },
  },

  setSorting: (newValues) =>
    set((state) => ({
      sorting: {
        ...state.sorting,
        ...newValues,
      },
    })),

  formData: new FormData(),
  setFormData: (request: FormData) => set({ formData: request }),

  isOpenViewRecord: false,
  setViewRecord: (modal: boolean) => set({ isOpenViewRecord: modal }),

  isOpenDiscardConfirmation: "",
  setDiscardConfirmation: (modal: string) => set({ isOpenDiscardConfirmation: modal }),

  isOpenSuccessAlert: "",
  setSuccessAlert: (modal: string) => set({ isOpenSuccessAlert: modal }),

  isOpenEditEmployeeDetails: false,
  setEditEmployeeDetails: (modal: boolean) => set({ isOpenEditEmployeeDetails: modal }),
  isOpenUpdateEmployeeDetails: false,
  setUpdateEmployeeDetails: (modal: boolean) => set({ isOpenEditEmployeeDetails: modal }),

  isOpenEditJobInfo: false,
  setEditJobInfo: (modal: boolean) => set({ isOpenEditJobInfo: modal }),
  isOpenUpdateJobInfo: false,
  setUpdateJobInfo: (modal: boolean) => set({ isOpenUpdateJobInfo: modal }),
  requestedJobInfoData: erJobInfoFormValues,
  setRequestedJobInfoData: (data: ERJobInfoFormProps) =>
    set({
      requestedJobInfoData: data,
    }),

  isOpenEditTimekeeping: false,
  setEditTimekeeping: (modal: boolean) => set({ isOpenEditTimekeeping: modal }),
  isOpenUpdateTimekeeping: false,
  setUpdateTimekeeping: (modal: boolean) => set({ isOpenUpdateTimekeeping: modal }),
  requestedTimekeepingData: [],
  setRequestedTimekeepingData: (data: SchedulePayloadItem[]) =>
    set({
      requestedTimekeepingData: data,
    }),

  isOpenEditPayroll: false,
  setEditPayroll: (modal: boolean) => set({ isOpenEditPayroll: modal }),
  isOpenUpdatePayroll: false,
  setUpdatePayroll: (modal: boolean) => set({ isOpenUpdatePayroll: modal }),
  requestedPayrollData: erPayrollFormValues,
  setRequestedPayrollData: (data: ERPayrollFormProps) =>
    set({
      requestedPayrollData: data,
    }),

  isOpenEditTeams: false,
  setEditTeams: (modal: boolean) => set({ isOpenEditTeams: modal }),
  isOpenUpdateTeams: false,
  setUpdateTeams: (modal: boolean) => set({ isOpenUpdateTeams: modal }),
  requestedTeamsData: [erTeamItemValues],
  setRequestedTeamsData: (data: ERTeamItems[]) =>
    set({
      requestedTeamsData: data,
    }),

  isOpenEditFiles201: false,
  setEditFiles201: (modal: boolean) => set({ isOpenEditFiles201: modal }),
  isOpenUpdateFiles201: false,
  setUpdateFiles201: (modal: boolean) => set({ isOpenUpdateFiles201: modal }),
  requestedFiles201Data: erTemasFormValues,
  setRequestedFiles201Data: (data: any) =>
    set({
      requestedFiles201Data: data,
    }),

  isOpenEditOtherInformation: false,
  setEditOtherInformation: (modal: boolean) => set({ isOpenEditOtherInformation: modal }),
  isOpenUpdateOtherInformation: false,
  setUpdateOtherInformation: (modal: boolean) => set({ isOpenUpdateOtherInformation: modal }),
  requestedOtherInformationData: [],
  setRequestedOtherInformationData: (data: any) =>
    set({
      requestedOtherInformationData: data,
    }),

  isOpenEditInformation: false,
  setEditInformation: (modal: boolean) => set({ isOpenEditInformation: modal }),
  isOpenUpdateInformation: false,
  setUpdateInformation: (modal: boolean) => set({ isOpenUpdateInformation: modal }),
  requestedInformationData: epInformationValues,
  setRequestedInformationData: (data: EPInformationProps) =>
    set({
      requestedInformationData: data,
    }),

  selectedEmployeeId: null,
  setSelectedEmployeeId: (id: number | null) => set({ selectedEmployeeId: id }),

  employmentRecordItems: employmentRecordValues,
  setEmploymentRecordItems: (items: EmploymentRecordResponse) =>
    set({
      employmentRecordItems: items,
    }),

  selectedScheduleRecord: [],
  setSelectedScheduleRecord: (records: SchedulesItems[]) => set({ selectedScheduleRecord: records }),

  isOpenDepartmentList: false,
  setDepartmentList: (modal: boolean) => set({ isOpenDepartmentList: modal }),
  selectedDepartmentRecord: [],
  setSelectedDepartmentRecord: (records: Department[]) => set({ selectedDepartmentRecord: records }),

  isOpenDivisionList: false,
  setDivisionList: (modal: boolean) => set({ isOpenDivisionList: modal }),
  selectedDivisionRecord: [],
  setSelectedDivisionRecord: (records: DivisionItems[]) => set({ selectedDivisionRecord: records }),

  isOpenSectionList: false,
  setSectionList: (modal: boolean) => set({ isOpenSectionList: modal }),
  selectedSectionRecord: [],
  setSelectedSectionRecord: (records: SectionItems[]) => set({ selectedSectionRecord: records }),

  isOpenPositionLevelList: false,
  setPositionLevelList: (modal: boolean) => set({ isOpenPositionLevelList: modal }),
  selectedPositionLevelRecord: [],
  setSelectedPositionLevelRecord: (records: PositionGroupItems[]) => set({ selectedPositionLevelRecord: records }),

  isOpenDesignationList: false,
  setDesignationList: (modal: boolean) => set({ isOpenDesignationList: modal }),
  selectedDesignationRecord: [],
  setSelectedDesignationRecord: (records: DesignationItems[]) => set({ selectedDesignationRecord: records }),

  isOpenBranchList: false,
  setBranchList: (modal: boolean) => set({ isOpenBranchList: modal }),
  selectedBranchRecord: [],
  setSelectedBranchRecord: (records: BranchItems[]) => set({ selectedBranchRecord: records }),

  reviewer: { id: 0, name: "" },
  setReviewer: (reviewer: { id: number; name: string }) => set({ reviewer: reviewer }),
  isOpenReviewer: false,
  setOpenReviewer: (modal: boolean) => set({ isOpenReviewer: modal }),

  approver: { id: 0, name: "" },
  setApprover: (approver: { id: number; name: string }) => set({ approver: approver }),
  isOpenApprover: false,
  setOpenApprover: (modal: boolean) => set({ isOpenApprover: modal }),

  scheduler: { id: 0, name: "" },
  setScheduler: (scheduler: { id: number; name: string }) => set({ scheduler: scheduler }),
  isOpenScheduler: false,
  setOpenScheduler: (modal: boolean) => set({ isOpenScheduler: modal }),

  openLookUpDialog: "",
  setLookUpDialog: (modal: string) => set({ openLookUpDialog: modal }),
  openDialog: "",
  setDialog: (modal: string) => set({ openDialog: modal }),
  openConfirmation: "",
  setConfirmation: (modal: string) => set({ openConfirmation: modal }),

  selectedCurrencyItem: [currencyItemValues],
  setSelectedCurrencyItem: (item: CurrencyItems[]) => set({ selectedCurrencyItem: item }),
  currency: { id: 0, name: "", code: "" },
  setCurrency: (currency: { id: number; name: string; code: string }) => set({ currency: currency }),

  selectedPaymentModeItem: [paymentModeItemValues],
  setSelectedPaymentModeItem: (item: PaymentModeItems[]) => set({ selectedPaymentModeItem: item }),
  paymentMode: { id: 0, name: "", code: "" },
  setPaymentMode: (paymentMode: { id: number; name: string; code: string | undefined }) =>
    set({ paymentMode: paymentMode }),

  selectedAccountTypeItem: [accountTypeItemValues],
  setSelectedAccountTypeItem: (item: AccountTypeItems[]) => set({ selectedAccountTypeItem: item }),
  accountType: { id: 0, name: "", code: "" },
  setAccountType: (accountType: { id: number; name: string; code: string | undefined }) =>
    set({ accountType: accountType }),

  selectedBankItem: [bankItemValues],
  setSelectedBankItem: (item: BankItems[]) => set({ selectedBankItem: item }),
  bank: { id: 0, name: "", code: "" },
  setBank: (bank: { id: number; name: string; code: string | undefined }) => set({ bank: bank }),

  requestBasicInformationData: erBasicInformationFormValues,
  setRequestBasicInformationData: (data: ERBasicInformationFormProps) => set({ requestBasicInformationData: data }),

  requestAddressData: erAddressFormValues,
  setRequestAddressData: (data: ERAddressFormProps) => set({ requestAddressData: data }),

  requestIdentificationData: erIdentificationFormValues,
  setRequestIdentificationData: (data: ERIdentificationFormProps) => set({ requestIdentificationData: data }),

  requestFamilyData: erFamilyFormValue,
  setRequestFamilyData: (data: ERFamilyFormProps) => set({ requestFamilyData: data }),

  requestContactsData: erContactFormValues,
  setRequestContactsData: (data: ERContactFormProps) => set({ requestContactsData: data }),

  requestDependentsData: erDependentsFormValues,
  setRequestDependentsData: (data: ERDependentFormProps) => set({ requestDependentsData: data }),

  requestEducationalData: erEducationalFormValues,
  setRequestEducationalData: (data: EREducationalFormProps) => set({ requestEducationalData: data }),

  requestEmploymentHistoryData: erEmploymentHistoryFormValues,
  setRequestEmploymentHistoryData: (data: EREmploymentHistoryFormProps) => set({ requestEmploymentHistoryData: data }),

  requestRequirementsData: erRequirementFormValues,
  setRequestRequirementsData: (data: ERRequirementFormProps) => set({ requestRequirementsData: data }),

  company: { id: 0, name: "" },
  setCompany: (company: { id: number; name: string }) => set({ company: company }),

  department: { id: 0, name: "" },
  setDepartment: (department: { id: number; name: string }) => set({ department: department }),

  branch: { id: 0, name: "" },
  setBranch: (branch: { id: number; name: string }) => set({ branch: branch }),

  removedTeamIds: [],
  setRemovedTeamIds: (ids: number[]) => set({ removedTeamIds: ids }),

  newEMRequestData: employmentRecordNewValues,
  setNewEMRequestData: (data: EmploymentRecordsNewPayload) => set({ newEMRequestData: data }),

  newEmployeeId: 0,
  setNewEmployeeId: (id: number) => set({ newEmployeeId: id }),
  newEmployeeData: null,
  setNewEmployeeData: (data: EMProfileByIdResponse) => set({ newEmployeeData: data }),

  openDrawer: false,
  setOpenDrawer: (drawer: boolean) => set({ openDrawer: drawer }),
}));
