import { HolidayItems } from "../models/response/holidayModel";

export const HolidayItemsValues: HolidayItems = {
  id: 0,
  code: "",
  name: "",
  holidayDate: { DateFrom: "", DateTo: "" },
  type: "",
  locationID: 0,
  location: "",
  repeat: "",
  dateCreated: "",
  createdBy: "",
  remarks: "",
  status: "",
};

export const holidayTypeData = [
  { value: "Regular Holiday", label: "Regular Holiday" },
  { value: "Special Non-working Holiday", label: "Special Non-working Holiday" },
  { value: "Special Working Holiday", label: "Special Working Holiday" },
];

export const repeatData = [
  { value: "Does not repeat", label: "Does not repeat" },
  { value: "Anually", label: "Anually" },
];

export const transformViewItems = (view: any) => ({
  code: view.code,
  name: view.name,

  holidayDate: {
    DateFrom: view.holidayDate.DateFrom,
    DateTo: view.holidayDate.DateTo,
  },
  type: view.type,
  location: view.location,
  locationID: view.locationID,
  repeat: view.repeat,
  remarks: view.remarks,
});
