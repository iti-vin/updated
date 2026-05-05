export interface HolidayResponses {
  items: HolidayItems[];
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface HolidayItems {
  id: number;
  code: string;
  name: string;
  holidayDate: { DateFrom: string; DateTo: string };
  type: string;
  location: string;
  locationID: number;
  repeat: string;
  dateCreated: string;
  createdBy: string;
  remarks: string;
  status: string;
}

export interface LocationItems {
  id: number;
  code?: string;
  guid?: string;
  name: string;
  description?: string;
}
