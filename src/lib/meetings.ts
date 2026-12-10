export type ScheduleEntry = {
	title?: string;
	day: string;
	time: string;
	location?: string;
	mapsUrl?: string;
	description?: string;
	note?: string;
};

export type Meeting = {
	title: string;
	icon: string;
	time: string;
	location: string;
	mapsUrl: string;
	text: string;
	note: string;
};

const defaultMeetingIcon = "mdi:calendar-clock";

const meetingIcons: { keyword: string; icon: string }[] = [
	{ keyword: "general", icon: "mdi:account-group-outline" },
	{ keyword: "maker", icon: "mdi:hammer-wrench" },
	{ keyword: "workshop", icon: "mdi:school-outline" }
];

export const fallbackMeetings: Meeting[] = [
	{
		title: "General Meetings",
		icon: "mdi:account-group-outline",
		time: "Fridays, 2:00 to 4:00 PM",
		location: "Mason Autonomy and Robotics Center",
		mapsUrl: "",
		text: "Announcements, a fun discussion question, and a hands-on activity like building drone kits or fixing FPV drones.",
		note: "Each meeting is listed on Mason360. RSVP with the Register button and check in with the QR code shown at the meeting."
	},
	{
		title: "Maker Meetings",
		icon: "mdi:hammer-wrench",
		time: "Tuesdays and Thursdays, 2:00 to 4:00 PM",
		location: "Mason Autonomy and Robotics Center",
		mapsUrl: "",
		text: "On request meetings, like office hours, where teams work on their projects in our lab space.",
		note: "Ping @Adith, @Toan Do or @will on Discord to request one. Lab access requires an officer."
	}
];

function iconForTitle(title: string): string {
	const lowerTitle = title.toLowerCase();
	return meetingIcons.find((entry) => lowerTitle.includes(entry.keyword))?.icon ?? defaultMeetingIcon;
}

export function meetingsFromSchedule(schedule: ScheduleEntry[]): Meeting[] {
	const titledEntries = schedule.filter((entry) => entry.title?.trim());
	if (titledEntries.length === 0) return fallbackMeetings;

	return titledEntries.map((entry) => {
		const title = entry.title?.trim() ?? "";
		return {
			title,
			icon: iconForTitle(title),
			time: `${entry.day}, ${entry.time}`,
			location: entry.location?.trim() ?? "",
			mapsUrl: entry.mapsUrl?.trim() ?? "",
			text: entry.description?.trim() ?? "",
			note: entry.note?.trim() ?? ""
		};
	});
}
