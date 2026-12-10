import type { UserInfo } from "../types/quiz";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type FormErrors = Partial<Record<keyof UserInfo, string>>;

export function validateUserInfo(user: UserInfo): FormErrors {
  const errors: FormErrors = {};
  if (!user.name.trim()) errors.name = "Nama wajib diisi.";
  if (!user.email.trim()) errors.email = "Email wajib diisi.";
  else if (!EMAIL_PATTERN.test(user.email.trim())) errors.email = "Format email tidak valid.";
  return errors;
}
