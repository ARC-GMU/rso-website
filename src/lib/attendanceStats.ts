import type { AttendanceRecord } from "$lib/memberSession";

const dayMs = 24 * 60 * 60 * 1000;
const weekMs = 7 * dayMs;

export type AttendanceStats = {
	meetings: number;
	minutes: number;
	currentStreak: number;
	longestStreak: number;
	thisMonth: number;
	lastAttended: Date | null;
	monthly: { label: string; count: number }[];
};

function recordDate(record: AttendanceRecord): Date {
	return new Date(record.meetingDate ?? record.signedInAt);
}

function weekNumber(date: Date): number {
	const monday = new Date(date);
	monday.setHours(0, 0, 0, 0);
	monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
	return Math.round(monday.getTime() / weekMs);
}

function streaks(weeks: number[], currentWeek: number) {
	const unique = [...new Set(weeks)].sort((a, b) => a - b);

	let longest = 0;
	let run = 0;
	for (let index = 0; index < unique.length; index++) {
		run = index > 0 && unique[index] === unique[index - 1] + 1 ? run + 1 : 1;
		longest = Math.max(longest, run);
	}

	let current = 0;
	const latest = unique[unique.length - 1];
	if (latest !== undefined && currentWeek - latest <= 1) {
		current = 1;
		for (let index = unique.length - 1; index > 0 && unique[index] === unique[index - 1] + 1; index--) {
			current++;
		}
	}

	return { current, longest };
}

function monthlyCounts(dates: Date[], now: Date, monthsShown: number) {
	const months: { label: string; count: number }[] = [];
	for (let offset = monthsShown - 1; offset >= 0; offset--) {
		const month = new Date(now.getFullYear(), now.getMonth() - offset, 1);
		const count = dates.filter(
			(date) => date.getFullYear() === month.getFullYear() && date.getMonth() === month.getMonth()
		).length;
		months.push({ label: month.toLocaleDateString(undefined, { month: "short" }), count });
	}
	return months;
}

export function attendanceStats(records: AttendanceRecord[], now = new Date()): AttendanceStats {
	const dates = records.map(recordDate).filter((date) => !Number.isNaN(date.getTime()));
	const { current, longest } = streaks(dates.map(weekNumber), weekNumber(now));
	const lastAttended = dates.length > 0 ? new Date(Math.max(...dates.map((date) => date.getTime()))) : null;

	return {
		meetings: records.length,
		minutes: records.reduce((total, record) => total + (record.durationMinutes ?? 0), 0),
		currentStreak: current,
		longestStreak: longest,
		thisMonth: dates.filter(
			(date) => date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth()
		).length,
		lastAttended,
		monthly: monthlyCounts(dates, now, 6)
	};
}
