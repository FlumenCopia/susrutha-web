export const SHORT_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
export const FULL_DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

export interface MonthlyRule {
  nth: number; // 1..5 or -1 (Last)
  day: string;
}

const ORDINAL_MAP: Record<number, string> = {
  1: "1st",
  2: "2nd",
  3: "3rd",
  4: "4th",
  5: "5th",
  [-1]: "Last",
};

function cleanBranchDisplayName(rawName?: string, rawCode?: string): string {
  const code = String(rawCode || "").toUpperCase();
  const name = String(rawName || "").trim();
  const lower = name.toLowerCase();
  if (code === "KTK" || lower.includes("kattakada") || lower.includes("susrutha institute")) {
    return "Kattakada";
  }
  if (code === "KDR" || code === "KWR" || lower.includes("kowdiar")) {
    return "Kowdiar";
  }
  return name;
}

export function formatMonthlyRuleShort(rule: MonthlyRule): string {
  const ord = ORDINAL_MAP[rule.nth] || `${rule.nth}th`;
  const shortDay = String(rule.day || "").trim().slice(0, 3);
  return `${ord} ${shortDay}`;
}

export function formatScheduleDaysSummary(entry: any): string {
  if (!entry || typeof entry !== "object") return "On Appointment";
  if (entry.scheduleSummary && typeof entry.scheduleSummary === "string") {
    return entry.scheduleSummary;
  }
  const weekly = Array.isArray(entry.days)
    ? entry.days.map((d: string) => String(d).trim().slice(0, 3)).filter(Boolean)
    : [];
  const monthly = Array.isArray(entry.monthlyRules)
    ? entry.monthlyRules.map(formatMonthlyRuleShort).filter(Boolean)
    : [];
  const all = [...weekly, ...monthly];
  return all.length > 0 ? all.join(", ") : "On Appointment";
}

export function formatAvailabilityEntryText(entry: any, includeBranchPrefix = true): string {
  if (!entry) return "";
  if (typeof entry === "string") return entry;
  const branchLabel = includeBranchPrefix
    ? cleanBranchDisplayName(
        entry.branchName || (typeof entry.branchId === "object" ? entry.branchId?.name : ""),
        entry.branchCode || (typeof entry.branchId === "object" ? entry.branchId?.code : "")
      )
    : "";
  const prefix = branchLabel ? `${branchLabel}: ` : "";
  const summary = formatScheduleDaysSummary(entry);
  const timing = entry.timings ? ` (${entry.timings})` : "";
  return `${prefix}${summary}${timing}`.trim();
}

export function findDoctorBranchAvailability(doc: any, branchOrId?: any): any | null {
  if (!doc || !Array.isArray(doc.availability) || doc.availability.length === 0) return null;
  if (!branchOrId) return doc.availability[0];

  const targetId = typeof branchOrId === "object" ? (branchOrId._id || branchOrId.id || "") : String(branchOrId);
  const targetCode = typeof branchOrId === "object"
    ? String(branchOrId.code || branchOrId.id || "").toUpperCase()
    : String(branchOrId).toUpperCase();
  const targetName = typeof branchOrId === "object"
    ? String(branchOrId.name || "").toLowerCase()
    : String(branchOrId).toLowerCase();

  return (
    doc.availability.find((a: any) => {
      const aBranchId = typeof a.branchId === "object" ? (a.branchId?._id || "") : String(a.branchId || "");
      const aCode = String(a.branchCode || (typeof a.branchId === "object" ? a.branchId?.code : "") || "").toUpperCase();
      const aName = String(a.branchName || (typeof a.branchId === "object" ? a.branchId?.name : "") || "").toLowerCase();

      if (targetId && aBranchId && String(aBranchId) === String(targetId)) return true;
      if (targetCode && aCode && aCode === targetCode) return true;
      if ((targetCode === "KDR" || targetCode === "KWR") && (aCode === "KDR" || aCode === "KWR")) return true;
      if (
        (targetCode === "KTK" || targetName.includes("kattakada") || targetName.includes("susrutha institute")) &&
        (aCode === "KTK" || aName.includes("kattakada") || aName.includes("susrutha institute"))
      ) {
        return true;
      }
      if (
        (targetCode === "KDR" || targetCode === "KWR" || targetName.includes("kowdiar")) &&
        (aCode === "KDR" || aCode === "KWR" || aName.includes("kowdiar"))
      ) {
        return true;
      }
      return false;
    }) || null
  );
}

export function getDoctorBranchTimings(doc: any, branchOrId?: any): string | null {
  const entry = findDoctorBranchAvailability(doc, branchOrId);
  return entry?.timings || null;
}

export function getDoctorWorkingDaysSummary(doc: any, branchOrId?: any): string {
  const entry = findDoctorBranchAvailability(doc, branchOrId);
  if (entry) {
    return formatScheduleDaysSummary(entry);
  }
  if (Array.isArray(doc?.availableDays) && doc.availableDays.length > 0 && !branchOrId) {
    return doc.availableDays.join(", ");
  }
  return "Mon - Sun";
}

function parseDateParts(dateStr: string) {
  const m = String(dateStr || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return null;
  const year = parseInt(m[1], 10);
  const month = parseInt(m[2], 10);
  const dayOfMonth = parseInt(m[3], 10);
  const utc = new Date(Date.UTC(year, month - 1, dayOfMonth));
  const dayOfWeek = utc.getUTCDay();
  const nthInMonth = Math.floor((dayOfMonth - 1) / 7) + 1;
  const nextWeek = new Date(Date.UTC(year, month - 1, dayOfMonth + 7));
  const isLastInMonth = nextWeek.getUTCMonth() !== month - 1;
  return {
    dateKey: `${m[1]}-${m[2]}-${m[3]}`,
    shortDay: SHORT_DAYS[dayOfWeek],
    fullDay: FULL_DAYS[dayOfWeek],
    nthInMonth,
    isLastInMonth,
  };
}

export function checkDoctorAvailability(doc: any, dateStr: string, branchOrId?: any): boolean {
  if (!dateStr || !doc) return true;
  const parts = parseDateParts(dateStr);
  if (!parts) return true;

  const entry = findDoctorBranchAvailability(doc, branchOrId);
  if (!entry) {
    if (Array.isArray(doc?.availability) && doc.availability.length > 0 && branchOrId) {
      return false;
    }
    return true;
  }

  if (Array.isArray(entry.blockedDates) && entry.blockedDates.includes(parts.dateKey)) {
    return false;
  }

  const weeklyDays: string[] = Array.isArray(entry.days) ? entry.days : [];
  const monthlyRules: MonthlyRule[] = Array.isArray(entry.monthlyRules) ? entry.monthlyRules : [];
  if (weeklyDays.length === 0 && monthlyRules.length === 0) return true;

  const matchesWeekly = weeklyDays.some((w) => {
    const clean = String(w).trim().toLowerCase();
    return clean.startsWith(parts.shortDay.toLowerCase());
  });

  const matchesMonthly = monthlyRules.some((rule) => {
    const ruleDay = String(rule.day || "").trim().toLowerCase().slice(0, 3);
    if (ruleDay !== parts.shortDay.toLowerCase()) return false;
    if (rule.nth === -1) return parts.isLastInMonth;
    return rule.nth === parts.nthInMonth;
  });

  return matchesWeekly || matchesMonthly;
}

export function formatDateToYYYYMMDD(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function findNextWorkingDate(doc: any, dateStr: string, branchOrId?: any, maxDays = 65): string {
  if (!dateStr) return formatDateToYYYYMMDD(new Date());
  const parts = parseDateParts(dateStr);
  if (!parts) return dateStr;
  const [y, m, d] = parts.dateKey.split("-").map(Number);

  for (let i = 1; i <= maxDays; i++) {
    const utc = new Date(Date.UTC(y, m - 1, d + i));
    const candidate = `${utc.getUTCFullYear()}-${String(utc.getUTCMonth() + 1).padStart(2, "0")}-${String(
      utc.getUTCDate()
    ).padStart(2, "0")}`;
    if (checkDoctorAvailability(doc, candidate, branchOrId)) {
      return candidate;
    }
  }
  return dateStr;
}

export function getDoctorBranchTimeSlots(
  doc: any,
  branchOrId?: any
): { id: string; label: string; period: string }[] {
  const branchEntry = findDoctorBranchAvailability(doc, branchOrId);
  if (!branchEntry || !Array.isArray(branchEntry.timeSlots) || branchEntry.timeSlots.length === 0) {
    return [];
  }

  return branchEntry.timeSlots.map((slot: string, idx: number) => {
    const upper = String(slot).toUpperCase();
    const hourMatch = upper.match(/^(\d{1,2})/);
    const hour = hourMatch ? parseInt(hourMatch[1], 10) : 0;
    const period = upper.includes("AM")
      ? "Morning"
      : upper.includes("PM")
      ? hour >= 4 && hour < 12
        ? "Evening"
        : "Afternoon"
      : "";
    return { id: `branch-slot-${idx}`, label: slot, period };
  });
}
