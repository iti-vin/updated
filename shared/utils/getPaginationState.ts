export interface PaginationInput<T> {
  total?: number;
  page?: number;
  pageSize?: number;
  items?: T[];
}

export interface PaginationMeta {
  total: number;
  page: number;
  pageSize: number;
  itemsLength: number;
  pageCount: number;
  startNumber: number;
  lastNumber: number;
}

export const getPaginationState = <T>(data?: PaginationInput<T>): PaginationMeta => {
  const total = data?.total ?? 0;
  const page = data?.page ?? 1;
  const pageSize = data?.pageSize ?? 15;
  const itemsLength = data?.items?.length ?? 0;

  const pageCount = pageSize > 0 ? Math.ceil(total / pageSize) : 0;

  const startNumber = itemsLength > 0 ? (page - 1) * pageSize + 1 : 0;

  const lastNumber = Math.min(page * pageSize, total);

  return {
    total,
    page,
    pageSize,
    itemsLength,
    pageCount,
    startNumber,
    lastNumber,
  };
};
