export const appendFormData = (fd: FormData, data: any, parentKey = "") => {
  Object.entries(data).forEach(([key, value]) => {
    const formKey = parentKey ? `${parentKey}[${key}]` : key;

    if (value instanceof File) {
      fd.append(formKey, value);
    } else if (Array.isArray(value)) {
      value.forEach((v, i) => {
        if (typeof v === "object" && v !== null) {
          appendFormData(fd, v, `${formKey}[${i}]`);
        } else {
          fd.append(`${formKey}[${i}]`, String(v ?? ""));
        }
      });
    } else if (typeof value === "object" && value !== null) {
      appendFormData(fd, value, formKey);
    } else {
      fd.append(formKey, String(value ?? ""));
    }
  });
};
