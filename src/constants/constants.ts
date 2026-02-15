export const BCRYPT_SALT = Number(process.env.BCRYPT_SALT) || 10;

export const MONGODB_URI = process.env.MONGODB_URI || "";

export const AUTH_SECRET = process.env.AUTH_SECRET || "";

export const ACCOUNT_TYPES_ARRAY = [
  { label: "User", icon: "👤", value: "USER" },
  { label: "Vendor", icon: "🏪", value: "VENDOR" },
  { label: "Admin", icon: "🖥", value: "ADMIN" },
] as const;

export type AccountType =
  typeof ACCOUNT_TYPES_ARRAY[number]["value"];

export const ROLE_VALUES = ACCOUNT_TYPES_ARRAY.map(
  (r) => r.value
);
