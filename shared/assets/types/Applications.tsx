export interface ApplicationPaginationProps {
  pageSize: number;
  pageCount: number;

  recordsLength: number;
  time: string;

  startNumber?: number;
  lastNumber?: number;
}
