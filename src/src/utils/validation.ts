export interface ValidationRule {
  field: string;
  test: (value: string) => boolean;
  message: string;
}

export type ValidationErrors = Record<string, string>;

export const validate = (rules: ValidationRule[], values: Record<string, string>): ValidationErrors => {
  const errors: ValidationErrors = {};
  for (const rule of rules) {
    const value = values[rule.field] ?? '';
    if (!rule.test(value)) {
      errors[rule.field] = rule.message;
    }
  }
  return errors;
};

export const rules = {
  required: (field: string, label: string): ValidationRule => ({
    field,
    test: (v: string) => v.trim().length > 0,
    message: `${label} is required`,
  }),
  email: (field: string): ValidationRule => ({
    field,
    test: (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
    message: 'Please enter a valid email address',
  }),
  minLength: (field: string, min: number, label: string): ValidationRule => ({
    field,
    test: (v: string) => v.trim().length >= min,
    message: `${label} must be at least ${min} characters`,
  }),
};
