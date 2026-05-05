import { PROFILE_VIEW } from "@/modules/user/AccountSettings/service/url";
import { docStatus } from "../assets/data/doc-status.json";
import { nationality } from "../assets/data/nationality.json";
import { citizenship } from "../assets/data/citizenship.json";
import { bloodType } from "../assets/data/blood-type.json";
import { civilStatus } from "../assets/data/civil-status.json";
import { religion } from "../assets/data/religion.json";
import { attainmentStatus } from "../assets/data/attainment-status.json";
import { attainment } from "../assets/data/attainment.json";
import { gender } from "../assets/data/gender.json";
import { zipCode } from "../assets/data/zip-code.json";
import { payrollGroup } from "../assets/data/payroll-group.json";
import { unionMember } from "../assets/data/union-member.json";
import { isRequiredToLog } from "../assets/data/isrequired-to-log.json";
import { requirements } from "../assets/data/requirements.json";
import { logType } from "../assets/data/log-type.json";
import pageSize from "../assets/data/page-size.json";
import { DateTimeUtils } from "./DateTimeUtils";
import { employmentStatus } from "../assets/data/employment-status.json";
import {
  acccountType,
  bank,
  currency,
  paymentMode,
  payrollParameter,
} from "shared/assets/data/payroll-select-config.json";

export function sentenceCase(text: string): string {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

interface MetaData {
  path: string;
  name: string;
  isUploaded: boolean;
}
interface IName {
  lastName?: string;
  firstName?: string;
  middleName?: string;
  suffix?: string;
}
export const parsePhotoData = (photoString: string | undefined): MetaData | null => {
  try {
    if (!photoString || photoString.trim() === "") {
      return null;
    }
    return JSON.parse(photoString) as MetaData;
  } catch (error) {
    return null;
  }
};

export const getPhotoUrl = (photoData: MetaData | null): string | null => {
  if (!photoData || !photoData.isUploaded || !photoData.path) {
    return null;
  }
  return `${PROFILE_VIEW}/${photoData.path}`;
};

const UPPERCASE_WORDS = new Set(["UCC", "HR"]);

export const toTitleCase = (str: string) => {
  return str
    .toLowerCase()
    .split(" ")
    .map((word) => {
      const upperWord = word.toUpperCase();

      if (UPPERCASE_WORDS.has(upperWord)) {
        return upperWord;
      }

      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
};

export const handleNameSuffixEmployee = (str: string) => {
  const hasSuffix = str.includes("-");
  if (hasSuffix) {
    const splitSuffix = str.split("-");
    const caseName = toTitleCase(splitSuffix[0].trim());

    const suffix = splitSuffix[1];

    return `${caseName}${suffix}`;
  } else {
    return toTitleCase(str);
  }
};

export const formatNameWithLastInitial = (name?: string) =>
  name
    ? name
        .trim()
        .split(" ")
        .map((word, i, arr) => (i === arr.length - 1 ? `${word[0].toUpperCase()}.` : word))
        .join(" ")
    : "";

export const getOrdinal = (n: number) => {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};

export interface FileAttachment {
  path: string;
  name?: string;
  isUploaded?: boolean;
}

export function parseFileAttachment(fileAttachment?: string): FileAttachment[] {
  if (!fileAttachment) return [];

  try {
    const parsed = JSON.parse(fileAttachment);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const convertNegativeToZero = (value: number): number => {
  return value < 0 ? 0 : value;
};

export const handleFormatName = (name?: IName) => {
  return `${toTitleCase(name?.lastName || "")}, ${toTitleCase(name?.firstName || "")} ${toTitleCase(name?.middleName || "")} ${name?.suffix || ""}`;
};
export const handleDisplayNameDashboard = (name?: IName) => {
  return `${toTitleCase(name?.lastName || "")}, ${toTitleCase(name?.firstName || "")} ${name?.suffix || ""} ${toTitleCase(name?.middleName || "")}`;
};

export const getInitials = (text: string) => {
  return text
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();
};
export const getWorkingDaysInMonth = (year: number, month: number): number => {
  const daysInMonth = new Date(year, month, 0).getDate();
  let count = 0;

  for (let day = 1; day <= daysInMonth; day++) {
    const dayOfWeek = new Date(year, month - 1, day).getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) count++;
  }

  return count;
};

interface CutoffParams {
  periodStart: string | Date;
  periodEnd: string | Date;
  cutoffStart: string | Date;
  cutoffEnd: string | Date;
  filingDeadline: number;
}

export function isWithinCutOffDate({
  periodStart,
  periodEnd,
  cutoffStart,
  cutoffEnd,
  filingDeadline,
}: CutoffParams): boolean {
  const start = new Date(periodStart);
  const end = new Date(periodEnd);
  const cutoffS = new Date(cutoffStart);
  const cutoffE = new Date(cutoffEnd);
  cutoffE.setDate(cutoffE.getDate() + filingDeadline);

  return start >= cutoffS && end <= cutoffE;
}

export const pageSizeMultiArray = Object.values(pageSize).map((item) => ({
  value: String(item.value),
  label: item.label,
}));

export const docStatusMultiArray = Object.values(docStatus).map((item) => ({
  value: String(item.id),
  label: item.label,
}));

export const docStatusArray = Object.values(docStatus).map((item) => ({
  value: item.label,
  label: item.label,
}));

export const nationalityArray = Object.values(nationality).map((item) => ({
  value: String(item.id),
  label: item.name,
}));

export const citizenshipArray = Object.values(citizenship).map((item) => ({
  value: String(item.id),
  label: item.name,
}));

export const bloodTypeArray = Object.values(bloodType).map((item) => ({
  value: String(item.id),
  label: item.name,
}));

export const civilStatusArray = Object.values(civilStatus).map((item) => ({
  value: String(item.id),
  label: item.name,
}));

export const religionArray = Object.values(religion).map((item) => ({
  value: String(item.id),
  label: item.name,
}));

export const attainmentStatusArray = Object.values(attainmentStatus).map((item) => ({
  value: String(item.id),
  label: item.name,
}));

export const attainmentArray = Object.values(attainment).map((item) => ({
  value: String(item.id),
  label: item.name,
}));

export const genderArray = Object.values(gender).map((item) => ({
  value: String(item.id),
  label: item.name,
}));

export const zipCodeArray = Object.values(zipCode).map((item) => ({
  value: String(item.id),
  label: item.zipCode,
}));

export const payrollGroupArray = Object.values(payrollGroup).map((item) => ({
  value: String(item.id),
  label: item.name,
}));

export const unionMemberpArray = Object.values(unionMember).map((item) => ({
  value: String(item.id),
  label: item.name,
}));

export const isRequiredToLogpArray = Object.values(isRequiredToLog).map((item) => ({
  value: String(item.value),
  label: item.name,
}));

export const requirementsArray = Object.values(requirements).map((item) => ({
  value: item.label,
  label: item.label,
}));

export const logTypeArray = Object.values(logType).map((item) => ({
  value: item.value,
  label: item.label,
}));

export const branchArray = Object.values(logType).map((item) => ({
  value: item.value,
  label: item.label,
}));

export const employmentStatusArray = Object.values(employmentStatus).map((item) => ({
  value: String(item.id),
  label: item.name,
}));

export type SelectItem = {
  value: string;
  label: string;
  code?: string;
};

export const resolveLookup = (arr: SelectItem[], id: number) => {
  const found = arr.find((item) => item.value === String(id));
  return {
    Id: id,
    Name: found?.label ?? "",
    Code: found?.code ?? "",
  };
};

export const resolveLookupName = (list: { value: string; label: string }[], id: string | number) =>
  list.find((item) => item.value === String(id))?.label ?? "";

export const payrollParameterArray = payrollParameter.map((item) => ({
  value: String(item.id),
  label: item.name,
  code: item.code,
}));

export const paymentModeArray = paymentMode.map((item) => ({
  value: String(item.id),
  label: item.name,
}));

export const accountTypeArray = acccountType.map((item) => ({
  value: String(item.id),
  label: item.name,
  code: item.code,
}));

export const currencyArray = currency.map((item) => ({
  value: String(item.id),
  label: item.name,
  code: item.code,
}));

export const bankArray = bank.map((item) => ({
  value: String(item.id),
  label: item.name,
  code: item.code,
}));

export const regex = {
  removeNonDigits: /\D/g,
  removeDots: /\./g,
};

export const formatContactNo = (value: string) => {
  const digits = value.replace(regex.removeNonDigits, "").slice(0, 10);

  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)} ${digits.slice(3)}`;
  return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
};

export const sanitizeContactNo = (value?: string | number | null) => {
  if (value === null || value === undefined) return "";
  return String(value).replace(regex.removeNonDigits, "");
};

export const buildFullContactNo = (countryCode: string, value?: string | number | null) =>
  `${countryCode}${sanitizeContactNo(value)}`;

export const booleanToYesNo = (value: boolean) => (value ? "Yes" : "No");

export const fieldDisplayNames: Record<string, string> = {
  TimeInOut: "Log Time",
  LogType: "Log Type",
  Reason: "Reason",
  ReferenceNo: "Reference No.",
  FileAttachment: "Attachment",
  UploadedFile: "Uploaded File",
  TimeIn: "Time In",
  TimeOut: "Time Out",
  DateFrom: "Start Date",
  DateTo: "End Date",
  LocationBranchId: "Branch ID",
  LocationBranch: "Branch",
  MLDateFiled: "Missed Log Date",
  COSDatePeriod: "COS Period",
  DateFiled: "Date Filed",
  RestDay: "Rest Day",
  Schedule: "Requested Schedule",
  OBDatePeriod: "OB Period",
  OTDate: "Overtime Date",
};

export enum FieldKey {
  TimeIn = "TimeIn",
  TimeOut = "TimeOut",
  DateFrom = "DateFrom",
  DateTo = "DateTo",
  LocationBranchId = "LocationBranchId",
  LocationBranch = "LocationBranch",
  TimeInOut = "TimeInOut",
  MLDateFiled = "DateFiled",
  ReferenceNo = "ReferenceNo",
  COSDateFiled = "DateFiled",
  RestDay = "RestDay",
  Schedule = "Schedule",
  Reason = "Reason",
}

export const formatName = (name?: string | null) => {
  if (!name) return "";

  const romanRegex = /^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/i;

  return name
    .split(" ")
    .map((word) => {
      const clean = word.replace(".", "");
      const upper = clean.toUpperCase();

      if (romanRegex.test(upper)) {
        return upper;
      }

      if (/^(JR|SR)$/i.test(upper)) {
        return upper.charAt(0) + upper.slice(1).toLowerCase() + (word.endsWith(".") ? "." : "");
      }

      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
};

export const formatNonDefaultDate = (date?: string | Date | null) => {
  if (!date) return "";

  const parsed = new Date(date);

  if (isNaN(parsed.getTime())) return "";

  const year = parsed.getFullYear();

  if (year === 1900 || year === 1) return "";

  const isoString = typeof date === "string" ? date : parsed.toISOString();

  return DateTimeUtils.getIsoDateWord(isoString);
};

export const noneZeroValue = (value: number | null) => {
  if (!value) return null;

  return value !== 0 ? value : null;
};

type FileInfo = {
  path: string;
  name: string;
  type: string;
  fileSize: number;
  isUploaded: boolean;
};

export const getFileNameType = (fileList: string) => {
  const parsed: FileInfo[] = JSON.parse(fileList);

  return parsed.map(({ name, type }) => ({ name, type }));
};
