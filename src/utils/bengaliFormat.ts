const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBengaliDigits(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => BENGALI_DIGITS[Number(digit)] ?? digit);
}

export function padTwoBengali(num: number): string {
  const padded = String(Math.max(0, Math.floor(num))).padStart(2, '0');
  return toBengaliDigits(padded);
}

export interface CountdownState {
  isBirthdayReached: boolean;
  isBirthdayToday: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function getBirthdayCountdown(targetIso: string, nowMs: number = Date.now()): CountdownState {
  const targetMs = new Date(targetIso).getTime();
  const diff = targetMs - nowMs;

  const nowDate = new Date(nowMs);
  const targetDate = new Date(targetMs);
  const isBirthdayToday =
    nowDate.getFullYear() === targetDate.getFullYear() &&
    nowDate.getMonth() === targetDate.getMonth() &&
    nowDate.getDate() === targetDate.getDate();

  if (diff <= 0) {
    return {
      isBirthdayReached: true,
      isBirthdayToday,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    isBirthdayReached: false,
    isBirthdayToday,
    days,
    hours,
    minutes,
    seconds,
  };
}

export interface LoveDurationStats {
  totalDays: number;
  totalWeeks: number;
  remainingDaysAfterWeeks: number;
  totalHours: number;
  approxMonths: number;
  daysOnBirthday: number;
}

export function getLoveDurationStats(
  startIso: string,
  birthdayIso: string,
  nowMs: number = Date.now(),
): LoveDurationStats {
  const startMs = new Date(startIso).getTime();
  const birthdayMs = new Date(birthdayIso).getTime();

  const elapsedMs = Math.max(0, nowMs - startMs);
  const totalDays = Math.floor(elapsedMs / 86400000);
  const totalWeeks = Math.floor(totalDays / 7);
  const remainingDaysAfterWeeks = totalDays % 7;
  const totalHours = Math.floor(elapsedMs / 3600000);
  const approxMonths = Math.max(1, Math.round((totalDays / 30.4375) * 10) / 10);

  const daysOnBirthday = Math.max(0, Math.round((birthdayMs - startMs) / 86400000));

  return {
    totalDays,
    totalWeeks,
    remainingDaysAfterWeeks,
    totalHours,
    approxMonths,
    daysOnBirthday,
  };
}
