// Auth
export const ACCESS_COOKIE = "x-token";
export const REFRESH_COOKIE = "x-refresh";

// Validation
// Validation patterns extracted for reuse and performance
export const NAME_REGEX = /^[A-Za-z\s]+$/;
export const PHONE_REGEX = /^\+(?:[0-9] ?){6,14}[0-9]$/;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const EMAIL_VALIDATION_MESSAGE = "Please enter a valid email address.";

export const REQUIRED_FIELD_MESSAGE = "This field is required.";
export const EMAIL_REQUIRED_MESSAGE = "Email is required.";
export const PASSWORD_REQUIRED_MESSAGE = "Password is required.";

// 2. Password rules
export const PASSWORD_MIN_LENGTH = 6;
export const PASSWORD_MIN_LENGTH_MESSAGE = `Password must be at least ${PASSWORD_MIN_LENGTH} characters long.`;
export const PASSWORD_RULES = [
  { required: true, message: PASSWORD_REQUIRED_MESSAGE },
  { min: PASSWORD_MIN_LENGTH, message: PASSWORD_MIN_LENGTH_MESSAGE },
];

export const EMAIL_RULES = [
  { required: true, message: EMAIL_REQUIRED_MESSAGE },
  { pattern: EMAIL_REGEX, message: EMAIL_VALIDATION_MESSAGE },
];

export const DEFAULT_TABLE_PAGE_SIZE = 5;
export const DEFAULT_MODAL_WIDTH = 600;

export const DUMMY_AVATAR_URL = "https://i.pravatar.cc/240";
export const DUMMY_IMAGE_URL =
  "https://images.unsplash.com/photo-1750086721456-28c384a8896b?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

export const COMPANY_TOPICS = [
  { value: "buddy", label: "Buddy / Mentorship" },
  { value: "payouts", label: "Payouts & Finance" },
  { value: "compliance", label: "Compliance & KYC" },
  { value: "partnership", label: "Partnership / Program" },
  { value: "other", label: "Other (Company)" },
];

export const TECH_TOPICS = [
  { value: "login", label: "Login / Access" },
  { value: "payment", label: "Payments & Billing" },
  { value: "bug", label: "Bug Report" },
  { value: "feature", label: "Feature Request" },
  { value: "data", label: "Data / Sync" },
  { value: "other", label: "Other (Technical)" },
];

export const EMPTY_LIST_TEXT = "Nothing to show.";

export const DATE_FORMATS = {
  // Full Date Formats
  FULL_DATE: "yyyy-MM-dd", // 2025-09-09
  FULL_DATE_SLASH: "dd/MM/yyyy", // 09/09/2025
  FULL_DATE_DOTS: "dd.MM.yyyy", // 09.09.2025

  // Date + Time
  DATE_TIME: "yyyy-MM-dd HH:mm", // 2025-09-09 14:30
  DATE_TIME_SECONDS: "yyyy-MM-dd HH:mm:ss", // 2025-09-09 14:30:15
  ISO_WITH_TIME: "yyyy-MM-dd'T'HH:mm:ss", // 2025-09-09T14:30:15

  // Time only
  TIME_24H: "HH:mm", // 14:30
  TIME_24H_SECONDS: "HH:mm:ss", // 14:30:15
  TIME_12H: "hh:mm a", // 02:30 PM

  // Readable Formats
  READABLE_DATE: "MMMM d, yyyy", // September 9, 2025
  READABLE_DATE_SHORT: "MMM d, yyyy", // Sep 9, 2025
  READABLE_DAY_DATE: "EEEE, MMMM d", // Tuesday, September 9

  // Week / Month / Year
  DAY_NAME: "EEEE", // Tuesday
  MONTH_NAME: "MMMM", // September
  SHORT_MONTH_NAME: "MMM", // Sep
  YEAR: "yyyy", // 2025
};
