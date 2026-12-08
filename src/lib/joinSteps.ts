import { discordUrl, mason360Url } from "$lib/theme/content";

export type JoinStep = {
	title: string;
	text: string;
	icon: string;
	action?: { label: string; href: string; external: boolean };
};

export const joinSteps: JoinStep[] = [
	{
		title: "Join the Discord",
		text: "Most club conversation, announcements and team chats happen here.",
		icon: "mdi:discord",
		action: { label: "JOIN DISCORD", href: discordUrl, external: true }
	},
	{
		title: "Sign up on Mason360",
		text: "Register as an official member of the club with the university.",
		icon: "mdi:account-plus-outline",
		action: { label: "OPEN MASON360", href: mason360Url, external: true }
	},
	{
		title: "Come to a meeting",
		text: "No experience needed. Stop by any meeting and meet the team.",
		icon: "mdi:calendar-check-outline",
		action: { label: "SEE SCHEDULE", href: "/events", external: false }
	},
	{
		title: "Pick a project",
		text: "Find a project or sub team that interests you and start building.",
		icon: "mdi:rocket-launch-outline",
		action: { label: "BROWSE PROJECTS", href: "/projects", external: false }
	}
];
