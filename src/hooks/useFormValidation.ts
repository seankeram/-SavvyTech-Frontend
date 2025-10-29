import { useCallback, useEffect, useState } from "react";
import type { ItemFormData } from "../types/item";

interface UseFormValidationReturn {
  formData: ItemFormData;
  errors: Partial<Record<keyof ItemFormData, string>>;
  handleChange: (field: keyof ItemFormData, value: string) => void;
  validate: () => boolean;
  reset: (initialData?: ItemFormData) => void;
}

export const useFormValidation = (
  initialData: ItemFormData
): UseFormValidationReturn => {
  const [formData, setFormData] = useState<ItemFormData>(initialData);
  const [errors, setErrors] = useState<
    Partial<Record<keyof ItemFormData, string>>
  >({});

  useEffect(() => {
    setFormData(initialData);
    setErrors({});
  }, [initialData]);

  const handleChange = useCallback(
    (field: keyof ItemFormData, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => {
        const newErrors = { ...prev };
        if (newErrors[field]) {
          delete newErrors[field];
        }
        return newErrors;
      });
    },
    []
  );

  const validate = useCallback((): boolean => {
    const newErrors: Partial<Record<keyof ItemFormData, string>> = {};

    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    }

    if (!formData.subtitle.trim()) {
      newErrors.subtitle = "Subtitle is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const reset = useCallback((newInitialData?: ItemFormData) => {
    setFormData(newInitialData || { title: "", subtitle: "" });
    setErrors({});
  }, []);

  return {
    formData,
    errors,
    handleChange,
    validate,
    reset,
  };
};
