export type ValidationErrorResponse = {
  type: string;
  title: string;
  status: number;
  errors: Record<string, string[]> | undefined;
  errorCodes: Record<string, string[]>;
  traceId?: string;
  detail?: string;
  instance?: string;
};
