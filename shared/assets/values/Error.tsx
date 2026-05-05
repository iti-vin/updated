export const ErrorFormValidation = {
  FileAttachment: {
    value: 25,
    required: "Attachment is required.",
    maximum: "Maximum file size accepted is 25MB.",
    notSupported: "File type unsupported.",
    allowedTypes: [
      "image/jpeg",
      "image/png",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/pdf",
    ],
  },
  Reason: {
    required: "Reason is required.",
    minimum: {
      value: 8,
      description: "Minimum 8 characters required.",
    },
    maximum: {
      value: 150,
      description: "Reason: limited to 150 characters. You have reached the maximum character limit.",
    },
  },

  Employee: {
    required: "Employee is required.",
  },
};
