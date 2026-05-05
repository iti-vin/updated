import { ErrorFormValidation } from "@shared/assets/values/Error";

const getNormalizedLength = (value: string) => value.replace(/\r/g, "").replace(/\n/g, "").length;

export const useValidate = {
  FileAttachment: (files?: File[]) => {
    const fileAttachment = ErrorFormValidation.FileAttachment;

    const allowedTypes = fileAttachment.allowedTypes;

    if (!files || files.length === 0) {
      return fileAttachment.required;
    }

    const allowedExtensions = ["pdf", "doc", "docx", "png", "jpg", "jpeg"];
    const maxBytes = fileAttachment.value * 1024 * 1024;

    for (const file of files) {
      if (file.size > maxBytes) {
        return fileAttachment.maximum;
      }
      if (!allowedTypes.includes(file.type)) {
        const ext = file.name.split(".").pop()?.toLowerCase();

        if (!ext || !allowedExtensions.includes(ext)) {
          return fileAttachment.notSupported;
        }
      }
    }

    return null;
  },

  Reason: (value: string) =>
    value.trim().length === 0
      ? ErrorFormValidation.Reason.required
      : value.trim().length < ErrorFormValidation.Reason.minimum.value
        ? ErrorFormValidation.Reason.minimum.description
        : getNormalizedLength(value) > ErrorFormValidation.Reason.maximum.value
          ? ErrorFormValidation.Reason.maximum.description
          : null,

  ForEmployeeId: (value: number) => {
    if (value === 0) return ErrorFormValidation.Employee.required;
    return null;
  },
};
