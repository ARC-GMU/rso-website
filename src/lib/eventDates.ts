const eventTimeZone = "America/New_York";

export type EventDateParts = { weekday: string; month: string; day: string; year: string; monthKey: string; monthLabel: string };

export function eventDateParts(dateText: string): EventDateParts {
	const date = new Date(dateText);
	const part = (options: Intl.DateTimeFormatOptions) =>
		date.toLocaleDateString("en-US", { ...options, timeZone: eventTimeZone });

	const year = part({ year: "numeric" });
	const monthNumber = part({ month: "2-digit" });

	return {
		weekday: part({ weekday: "short" }).toUpperCase(),
		month: part({ month: "short" }).toUpperCase(),
		day: part({ day: "numeric" }),
		year,
		monthKey: `${year}-${monthNumber}`,
		monthLabel: part({ month: "long", year: "numeric" }).toUpperCase()
	};
}

export function groupByMonth<T extends { date: string }>(events: T[]): { key: string; label: string; events: T[] }[] {
	const groups: { key: string; label: string; events: T[] }[] = [];
	for (const event of events) {
		const parts = eventDateParts(event.date);
		let group = groups.find((entry) => entry.key === parts.monthKey);
		if (!group) {
			group = { key: parts.monthKey, label: parts.monthLabel, events: [] };
			groups.push(group);
		}
		group.events.push(event);
	}
	return groups;
}
