import type { ProjectUpdate } from "$lib/memberSession";

const minuteMs = 60 * 1000;
const hourMs = 60 * minuteMs;
const dayMs = 24 * hourMs;

export function fullDate(value: string): string {
	if (!value) return "";
	return new Date(value).toLocaleDateString("en-US", {
		weekday: "short",
		month: "long",
		day: "numeric",
		year: "numeric"
	});
}

export function relativeDate(value: string, now = Date.now()): string {
	if (!value) return "";
	const elapsed = now - new Date(value).getTime();
	if (elapsed < hourMs) return "Just now";
	if (elapsed < dayMs) {
		const hours = Math.floor(elapsed / hourMs);
		return `${hours} hour${hours === 1 ? "" : "s"} ago`;
	}
	if (elapsed < 7 * dayMs) {
		const days = Math.floor(elapsed / dayMs);
		return `${days} day${days === 1 ? "" : "s"} ago`;
	}
	return new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function authorHref(update: ProjectUpdate): string | undefined {
	if (update.authorSubTeamSlug || update.authorSubTeamId) {
		return `/subteams/${update.authorSubTeamSlug || update.authorSubTeamId}`;
	}
	if (update.authorClubId) return `/member/${update.authorClubId}`;
	return undefined;
}
