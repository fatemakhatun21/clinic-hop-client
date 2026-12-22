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

export function validateProfileImageUrl(value) {
  const address = value.trim();
  if (!address) return "Enter a profile image URL.";
  if (/^https?:\/\//i.test(address) && !/\s/.test(address)) {
    try {
      const url = new URL(address);
      if ((url.protocol === "https:" || url.protocol === "http:") && url.hostname && !url.username && !url.password) return true;
    } catch {
      // Malformed URLs share the same validation message.
    }
  }
  return "Enter a full HTTP or HTTPS image URL.";
}

export function validatePublicRole(value) {
  return PUBLIC_ACCOUNT_ROLES.some(({ value: allowedRole }) => value === allowedRole) || "Choose Patient or Doctor / Operator.";
}
