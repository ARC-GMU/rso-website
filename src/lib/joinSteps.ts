import { discordUrl, mason360Url } from "$lib/theme/content";

export type JoinStep = {
	title: string;
	text: string;
	icon: string;
	action?: { label: string; href: string; external: boolean };
};

export const joinSteps: JoinStep[] = [
	{
		title: "Sign up on Mason360",
		text: "Join the club on Mason360 and RSVP for General Meetings.",
		icon: "mdi:account-plus-outline",
		action: { label: "OPEN MASON360", href: mason360Url, external: true }
	},
	{
		title: "Join the Discord",
		text: "Our main hub for announcements and team chats. Set your nickname to your first name.",
		icon: "mdi:discord",
		action: { label: "JOIN DISCORD", href: discordUrl, external: true }
	},
	{
		title: "Create an account",
		text: "Make a member account on this website so we can track your attendance.",
		icon: "mdi:account-circle-outline",
		action: { label: "CREATE ACCOUNT", href: "/account", external: false }
	},
	{
		title: "Come to a General Meeting",
		text: "Check in with the QR code shown at the meeting. One meeting makes you an active member.",
		icon: "mdi:calendar-check-outline",
		action: { label: "SEE SCHEDULE", href: "/events", external: false }
	},
	{
		title: "Join a project team",
		text: "Ask in Discord or at a meeting to join a team, or propose your own project.",
		icon: "mdi:rocket-launch-outline",
		action: { label: "BROWSE PROJECTS", href: "/projects", external: false }
	},
	{
		title: "Tell us what to teach",
		text: "Vote for the workshops you want with the Workshop Interest Form.",
		icon: "mdi:school-outline",
		action: { label: "OPEN FORMS", href: "/resources", external: false }
	}
];
