export const PASSWORD_HELP = "Use at least 6 characters, including uppercase and lowercase letters.";

export const PUBLIC_ACCOUNT_ROLES = [
  { value: "patient", label: "Patient" },
  { value: "operator", label: "Doctor / Operator" },
];

export function validateEmail(value) {
  const email = value.trim();
  if (!email) return "Enter your email address.";
  return (email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) || "Enter a valid email address.";
}

export function validatePassword(value) {
  if (!value) return "Enter your password.";
  if (value.length > 128) return "Use at most 128 characters.";
  return (value.length >= 6 && /[A-Z]/.test(value) && /[a-z]/.test(value)) || PASSWORD_HELP;
}

export function validatePhoto(files) {
  const file = files?.[0];
  if (!file) return "Choose a profile photo.";
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) return "Choose a JPEG, PNG or WebP photo.";
  if (!file.size || file.size > 5 * 1024 * 1024) return "Choose a nonempty photo up to 5 MB.";
  return true;
}

export function validatePublicRole(value) {
  return PUBLIC_ACCOUNT_ROLES.some(({ value: allowedRole }) => value === allowedRole) || "Choose Patient or Doctor / Operator.";
}
