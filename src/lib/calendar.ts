const eventTimeZone = "America/New_York";
const defaultDurationMinutes = 60;

export type CalendarEvent = {
	id: string;
	title: string;
	date: string;
	startTime?: string;
	endTime?: string;
	timeRange?: string;
	location?: string;
	description?: string;
};

type WallClock = { year: number; month: number; day: number; hour: number; minute: number };

function pad(value: number): string {
	return String(value).padStart(2, "0");
}

function eventDay(dateText: string): { year: number; month: number; day: number } {
	const parts = new Intl.DateTimeFormat("en-US", {
		timeZone: eventTimeZone,
		year: "numeric",
		month: "numeric",
		day: "numeric"
	}).formatToParts(new Date(dateText));
	const find = (type: string) => Number(parts.find((part) => part.type === type)?.value ?? 0);
	return { year: find("year"), month: find("month"), day: find("day") };
}

function parseClock(text: string): { hour: number; minute: number } | null {
	const match = text.trim().toUpperCase().match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?$/);
	if (!match) return null;
	let hour = Number(match[1]);
	const minute = Number(match[2] ?? 0);
	if (match[3] === "PM" && hour < 12) hour += 12;
	if (match[3] === "AM" && hour === 12) hour = 0;
	if (hour > 23 || minute > 59) return null;
	return { hour, minute };
}

function eventClocks(event: CalendarEvent) {
	if (event.startTime) {
		return { start: parseClock(event.startTime), end: event.endTime ? parseClock(event.endTime) : null };
	}
	const [startText, endText] = (event.timeRange ?? "").split("-");
	return {
		start: startText ? parseClock(startText) : null,
		end: endText ? parseClock(endText) : null
	};
}

function addMinutes(clock: WallClock, minutes: number): WallClock {
	const shifted = new Date(Date.UTC(clock.year, clock.month - 1, clock.day, clock.hour, clock.minute + minutes));
	return {
		year: shifted.getUTCFullYear(),
		month: shifted.getUTCMonth() + 1,
		day: shifted.getUTCDate(),
		hour: shifted.getUTCHours(),
		minute: shifted.getUTCMinutes()
	};
}

function formatDateStamp(clock: WallClock): string {
	return `${clock.year}${pad(clock.month)}${pad(clock.day)}`;
}

function formatDateTimeStamp(clock: WallClock): string {
	return `${formatDateStamp(clock)}T${pad(clock.hour)}${pad(clock.minute)}00`;
}

function eventRange(event: CalendarEvent) {
	const day = eventDay(event.date);
	const clocks = eventClocks(event);

	if (!clocks.start) {
		const start: WallClock = { ...day, hour: 0, minute: 0 };
		return { allDay: true, start, end: addMinutes(start, 24 * 60) };
	}

	const start: WallClock = { ...day, ...clocks.start };
	const startMinutes = clocks.start.hour * 60 + clocks.start.minute;
	const endMinutes = clocks.end ? clocks.end.hour * 60 + clocks.end.minute : -1;
	const duration = endMinutes > startMinutes ? endMinutes - startMinutes : defaultDurationMinutes;
	return { allDay: false, start, end: addMinutes(start, duration) };
}

function zoneOffset(clock: WallClock): string {
	const instant = new Date(Date.UTC(clock.year, clock.month - 1, clock.day, clock.hour, clock.minute));
	const zoneName =
		new Intl.DateTimeFormat("en-US", { timeZone: eventTimeZone, timeZoneName: "longOffset" })
			.formatToParts(instant)
			.find((part) => part.type === "timeZoneName")?.value ?? "";
	const match = zoneName.match(/GMT([+-]\d{2}):?(\d{2})?/);
	return match ? `${match[1]}:${match[2] ?? "00"}` : "-05:00";
}

function isoDay(clock: WallClock): string {
	return `${clock.year}-${pad(clock.month)}-${pad(clock.day)}`;
}

function isoMoment(clock: WallClock): string {
	return `${isoDay(clock)}T${pad(clock.hour)}:${pad(clock.minute)}:00${zoneOffset(clock)}`;
}

export function eventSchedule(event: CalendarEvent): { start: string; end: string; allDay: boolean } {
	const range = eventRange(event);
	if (range.allDay) return { start: isoDay(range.start), end: isoDay(range.start), allDay: true };
	return { start: isoMoment(range.start), end: isoMoment(range.end), allDay: false };
}

function plainText(html: string): string {
	return html
		.replace(/<[^>]*>/g, " ")
		.replace(/\s+/g, " ")
		.trim();
}

export function googleCalendarUrl(event: CalendarEvent, pageUrl: string): string {
	const range = eventRange(event);
	const dates = range.allDay
		? `${formatDateStamp(range.start)}/${formatDateStamp(range.end)}`
		: `${formatDateTimeStamp(range.start)}/${formatDateTimeStamp(range.end)}`;

	const details = [plainText(event.description ?? ""), pageUrl].filter(Boolean).join("\n\n");

	const params = new URLSearchParams({
		action: "TEMPLATE",
		text: event.title,
		dates,
		ctz: eventTimeZone,
		details,
		location: event.location ?? ""
	});
	return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function escapeIcsText(text: string): string {
	return text.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
}

export function icsFileContent(event: CalendarEvent, pageUrl: string): string {
	const range = eventRange(event);
	const now = new Date();
	const stamp = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`;

	const timing = range.allDay
		? [`DTSTART;VALUE=DATE:${formatDateStamp(range.start)}`, `DTEND;VALUE=DATE:${formatDateStamp(range.end)}`]
		: [
				`DTSTART;TZID=${eventTimeZone}:${formatDateTimeStamp(range.start)}`,
				`DTEND;TZID=${eventTimeZone}:${formatDateTimeStamp(range.end)}`
			];

	const description = [plainText(event.description ?? ""), pageUrl].filter(Boolean).join("\n\n");

	return [
		"BEGIN:VCALENDAR",
		"VERSION:2.0",
		"PRODID:-//Autonomous Robotics Club//Events//EN",
		"CALSCALE:GREGORIAN",
		"BEGIN:VEVENT",
		`UID:${event.id}-${formatDateStamp(range.start)}@gmu.autonomousrobotics.club`,
		`DTSTAMP:${stamp}`,
		...timing,
		`SUMMARY:${escapeIcsText(event.title)}`,
		`DESCRIPTION:${escapeIcsText(description)}`,
		`LOCATION:${escapeIcsText(event.location ?? "")}`,
		`URL:${pageUrl}`,
		"END:VEVENT",
		"END:VCALENDAR"
	].join("\r\n");
}

export function downloadIcsFile(event: CalendarEvent, pageUrl: string) {
	const blob = new Blob([icsFileContent(event, pageUrl)], { type: "text/calendar;charset=utf-8" });
	const link = document.createElement("a");
	link.href = URL.createObjectURL(blob);
	link.download = `${event.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase() || "event"}.ics`;
	link.click();
	setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
