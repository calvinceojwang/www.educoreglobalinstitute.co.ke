const MIN_PASSWORD_LENGTH = 6;

export interface PasswordPolicyResult {
  isValid: boolean;
  errors: string[];
}

export function validateStrongPassword(password: string): PasswordPolicyResult {
  const errors: string[] = [];

  if (password.length < MIN_PASSWORD_LENGTH) {
    errors.push("Password must be at least 6 characters");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

export function sanitizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function sanitizeTextInput(value: string): string {
  return value.replace(/[<>]/g, "").trim();
}
