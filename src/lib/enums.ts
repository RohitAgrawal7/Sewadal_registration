export const Gender = {
  Male: "Male",
  Female: "Female",
  Child: "Child",
} as const;
export type Gender = (typeof Gender)[keyof typeof Gender];
export const GENDERS = Object.values(Gender);

export const NationalIdType = {
  NationalID: "NationalID",
  Passport: "Passport",
  DriversLicense: "DriversLicense",
  Other: "Other",
} as const;
export type NationalIdType = (typeof NationalIdType)[keyof typeof NationalIdType];
export const NATIONAL_ID_TYPES = Object.values(NationalIdType);

/** Chhatrapati Sambhaji Nagar — official unit code and place name. */
export const UNIT_CATALOG = [
  { id: "186", code: "186", name: "Aurangabad" },
  { id: "220", code: "220", name: "Jalna" },
  { id: "572", code: "572", name: "Golegaon" },
  { id: "689", code: "689", name: "Khamgaon" },
  { id: "899", code: "899", name: "Janephal" },
  { id: "1039", code: "1039", name: "Chikhalee" },
  { id: "1086", code: "1086", name: "CIDCO" },
  { id: "1308", code: "1308", name: "Buldhana" },
  { id: "1309", code: "1309", name: "Sheogaon" },
  { id: "1375", code: "1375", name: "Sillod" },
  { id: "1419", code: "1419", name: "Nandura" },
  { id: "1606", code: "1606", name: "Waluj" },
  { id: "1665", code: "1665", name: "Paradh" },
  { id: "1678", code: "1678", name: "Paithan" },
  { id: "1774", code: "1774", name: "Jamkhed" },
  { id: "1848", code: "1848", name: "Ambad" },
  { id: "1849", code: "1849", name: "Malkapur" },
  { id: "1850", code: "1850", name: "Mehkar" },
  { id: "1851", code: "1851", name: "Shivna" },
  { id: "1867", code: "1867", name: "Lonar" },
  { id: "1884", code: "1884", name: "Wakad" },
  { id: "2057", code: "2057", name: "Pachod" },
] as const;

export type Unit = (typeof UNIT_CATALOG)[number]["id"];
export const UNITS = UNIT_CATALOG.map((unit) => unit.id) as [Unit, ...Unit[]];
export const Unit = Object.fromEntries(
  UNIT_CATALOG.map((unit) => [unit.id, unit.id])
) as { [K in Unit]: K };

export const MembershipStatus = {
  Active: "Active",
  Inactive: "Inactive",
  OnLeave: "OnLeave",
  Alumni: "Alumni",
} as const;
export type MembershipStatus =
  (typeof MembershipStatus)[keyof typeof MembershipStatus];
export const MEMBERSHIP_STATUSES = Object.values(MembershipStatus);

export const AttendanceStatus = {
  Present: "Present",
  Absent: "Absent",
  Late: "Late",
  Excused: "Excused",
} as const;
export type AttendanceStatus =
  (typeof AttendanceStatus)[keyof typeof AttendanceStatus];
export const ATTENDANCE_STATUSES = Object.values(AttendanceStatus);
