export const getChangedFields = (newValues: any, oldValues: any, optionalKeys: string[] = []) => {
  const changes: Record<string, { from: any; to: any }> = {};

  Object.keys(newValues).forEach((key) => {
    const newVal = newValues[key];
    const oldVal = oldValues[key];

    const isOptional = optionalKeys.includes(key);

    if (
      !isOptional &&
      (newVal === null ||
        newVal === undefined ||
        (typeof newVal === "string" && newVal.trim() === "") ||
        newVal === "Invalid Date")
    ) {
      return;
    }

    if (JSON.stringify(newVal) !== JSON.stringify(oldVal)) {
      changes[key] = { from: oldVal, to: newVal };
    }
  });

  return changes;
};
