import { ValidationErrorResponse } from "@shared/assets/types/Error";

enum HttpStatus {
  BadRequest = 400,
  NotFound = 404,
  InternalServerError = 500,
}

export function displayErrors(error: {
  response: { data: ValidationErrorResponse };
  status: number;
}): string | string[] {
  const errorData = error.response.data;

  let messages: string | string[] = "";

  if (errorData.errors && Object.entries(errorData.errors).length > 0) {
    messages = Object.entries(errorData.errors).flatMap(([_, errs]) => errs.map((msg) => `${msg}`));
  } else if (error.status === HttpStatus.BadRequest) {
    messages = errorData.title;
  } else if (error.status === HttpStatus.NotFound) {
    messages = errorData.title;
  } else if (error.status === HttpStatus.InternalServerError) {
    messages = errorData.detail!
      ? errorData.detail
      : "500 Internal Server Error, Please Contact HRDotNet Support for assistance.";
  }

  return messages;
}
