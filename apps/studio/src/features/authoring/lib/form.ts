export const readField = (formData: FormData, key: string): string => {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
};

export const optionalField = (value: string): string | undefined => (value.length > 0 ? value : undefined);
