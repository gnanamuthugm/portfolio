// Shared utility functions for experience calculation

// Parse date strings like "25 June 2026" or "Present"
export function parseMonthYear(str) {
  if (!str || str.trim().toLowerCase() === "present") {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  }

  const date = new Date(str);

  if (!isNaN(date.getTime())) {
    return new Date(date.getFullYear(), date.getMonth(), 1);
  }

  const monthMap = {
    January: 0,
    February: 1,
    March: 2,
    April: 3,
    May: 4,
    June: 5,
    July: 6,
    August: 7,
    September: 8,
    October: 9,
    November: 10,
    December: 11,
  };

  const parts = str.trim().split(" ");

  return new Date(Number(parts[1]), monthMap[parts[0]], 1);
}

// Format value with singular/plural: 1 year | 2 years | 1 month | 3 months
export function fmt(value, unit) {
  if (value === 0) return null;
  return `${value} ${unit}${value === 1 ? "" : "s"}`;
}

// Returns { years, months }
// Logic: from start month up to (and including) current/end month
export function getDurationParts(startStr, endStr) {
  const start = parseMonthYear(startStr);
  const end = parseMonthYear(endStr);

  // Difference in months — from start of startMonth to start of endMonth
  // e.g. Sep 2025 → Sep 2025 = 1 month (just started, 1 month counted)
  // Sep 2025 → Oct 2025 = 2 months, etc.
  let totalMonths =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth()) +
    1; // +1 to count the starting month

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  return { years, months };
}

// Calculate total experience from a list of employment entries
// Returns { yearPart, monthPart }
export function calcTotalExp(expList) {
  let total = 0;
  expList.forEach((exp) => {
    const { years, months } = getDurationParts(exp.start, exp.end);
    total += years * 12 + months;
  });
  const y = Math.floor(total / 12);
  const m = total % 12;
  return {
    yearPart: fmt(y, "year"),
    monthPart: fmt(m, "month"),
    totalYears: y,
    totalMonths: m,
  };
}

// Calculate IT experience by filtering entries where isIT is true
export function calcITExp(expList) {
  const itEntries = expList.filter((exp) => exp.isIT === true);
  return calcTotalExp(itEntries);
}
