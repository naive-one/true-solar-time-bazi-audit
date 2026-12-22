#!/usr/bin/env node
/**
 * Zero-dependency True Solar Time & Historical IANA DST auditor for BaZi (Four Pillars) hour-pillar boundaries.
 * Reproduces birthplace longitude offset, Spencer (1971) Equation of Time, and historical DST shifts
 * (such as Mainland China 1986-1991 summer DST, Singapore meridian offset, and Madrid double-summer shift).
 *
 * Interactive online calculator: https://exactfate.com/true-solar-time-calculator
 */

export function utcOffsetMinutesAt(utcMs, timezone) {
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
    hourCycle: 'h23',
  });
  const map = {};
  for (const p of fmt.formatToParts(new Date(utcMs))) {
    if (p.type !== 'literal') map[p.type] = Number.parseInt(p.value, 10);
  }
  const h = map.hour === 24 ? 0 : map.hour;
  const asUtc = Date.UTC(map.year, map.month - 1, map.day, h, map.minute, map.second);
  return Math.round((asUtc - utcMs) / 60_000);
}

export function localWallToUtcMs({ year, month, day, hour, minute }, timezone) {
  const naive = Date.UTC(year, month - 1, day, hour, minute, 0);
  const o1 = utcOffsetMinutesAt(naive, timezone);
  let cand = naive - o1 * 60_000;
  const o2 = utcOffsetMinutesAt(cand, timezone);
  if (o2 !== o1) cand = naive - o2 * 60_000;
  return cand;
}

export function equationOfTimeMinutes(utcMs) {
  const d = new Date(utcMs);
  const jan1 = Date.UTC(d.getUTCFullYear(), 0, 1);
  const gamma = ((2 * Math.PI) / 365.2422) * ((utcMs - jan1) / 86_400_000);
  return 229.18 * (
    0.000075
    + 0.001868 * Math.cos(gamma)
    - 0.032077 * Math.sin(gamma)
    - 0.014615 * Math.cos(2 * gamma)
    - 0.040849 * Math.sin(2 * gamma)
  );
}

const SHICHEN = ['Zi (23-01)', 'Chou (01-03)', 'Yin (03-05)', 'Mao (05-07)', 'Chen (07-09)', 'Si (09-11)',
  'Wu (11-13)', 'Wei (13-15)', 'Shen (15-17)', 'You (17-19)', 'Xu (19-21)', 'Hai (21-23)'];

export function shichenOf(hour) {
  return SHICHEN[Math.floor(((hour + 1) % 24) / 2)];
}

export function auditTrueSolarTime({ label, year, month, day, hour, minute, timezone, longitude }) {
  const utcMs = localWallToUtcMs({ year, month, day, hour, minute }, timezone);
  const actualOffset = utcOffsetMinutesAt(utcMs, timezone);
  const janOffset = utcOffsetMinutesAt(Date.UTC(year, 0, 15, 12), timezone);
  const julOffset = utcOffsetMinutesAt(Date.UTC(year, 6, 15, 12), timezone);
  const standardOffset = Math.min(janOffset, julOffset);
  const dstMinutes = actualOffset - standardOffset;
  const standardMeridian = standardOffset / 4;
  const longitudeMinutes = (longitude - standardMeridian) * 4;
  const eotMinutes = equationOfTimeMinutes(utcMs);
  const totalShift = -dstMinutes + longitudeMinutes + eotMinutes;
  const solarMs = Date.UTC(year, month - 1, day, hour, minute, 0) + Math.round(totalShift * 60_000);
  const sd = new Date(solarMs);
  const solarHour = sd.getUTCHours();
  const solarMin = sd.getUTCMinutes();
  return {
    label,
    civilTime: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
    solarTime: `${String(solarHour).padStart(2, '0')}:${String(solarMin).padStart(2, '0')}`,
    dstMinutes,
    longitudeMinutes: Number(longitudeMinutes.toFixed(2)),
    eotMinutes: Number(eotMinutes.toFixed(2)),
    totalShiftMinutes: Number(totalShift.toFixed(2)),
    civilBranch: shichenOf(hour),
    solarBranch: shichenOf(solarHour),
    branchFlipped: shichenOf(hour) !== shichenOf(solarHour),
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const cases = [
    { label: 'Beijing 1990 Summer DST', year: 1990, month: 7, day: 15, hour: 13, minute: 10, timezone: 'Asia/Shanghai', longitude: 116.4074 },
    { label: 'Singapore Meridian Offset', year: 1995, month: 2, day: 12, hour: 11, minute: 30, timezone: 'Asia/Singapore', longitude: 103.8198 },
    { label: 'Madrid Double Summer Shift', year: 1998, month: 7, day: 20, hour: 1, minute: 45, timezone: 'Europe/Madrid', longitude: -3.7038 },
    { label: 'Chengdu West Meridian', year: 1988, month: 8, day: 10, hour: 13, minute: 20, timezone: 'Asia/Shanghai', longitude: 104.0668 },
  ];
  console.table(cases.map(auditTrueSolarTime));
}
