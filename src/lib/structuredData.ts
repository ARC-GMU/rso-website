import { defaultShareImage, discordUrl, siteName, siteUrl } from "$lib/theme/content";
import { eventSchedule, type CalendarEvent } from "$lib/calendar";
import { mapsLink } from "$lib/maps";

export function absoluteUrl(path: string): string {
	if (!path) return "";
	if (/^https?:\/\//.test(path)) return path;
	return `${siteUrl}${path.startsWith("/") ? "" : "/"}${path}`;
}

function plainText(html: string | undefined): string {
	return (html ?? "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function isoDate(value: string | null | undefined): string | undefined {
	if (!value) return undefined;
	const date = new Date(value);
	return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}

export function clubOrganization() {
	return {
		"@type": "Organization",
		name: siteName,
		alternateName: "ARC",
		url: siteUrl,
		logo: absoluteUrl(defaultShareImage),
		parentOrganization: { "@type": "CollegeOrUniversity", name: "George Mason University" }
	};
}

export function organizationSchema(socialUrls: string[] = []) {
	return { ...clubOrganization(), sameAs: [discordUrl, ...socialUrls].filter(Boolean) };
}

export function eventSchema(event: CalendarEvent & { eventAddress?: string; rsvpUrl?: string; mapsUrl?: string }, path: string) {
	const schedule = eventSchedule(event);
	const address = plainText(event.eventAddress);

	return {
		"@type": "Event",
		name: event.title,
		description: plainText(event.description) || undefined,
		startDate: schedule.start,
		endDate: schedule.end,
		eventStatus: "https://schema.org/EventScheduled",
		eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
		url: absoluteUrl(path),
		image: [absoluteUrl(defaultShareImage)],
		location: {
			"@type": "Place",
			name: event.location || siteName,
			address: address || event.location || "George Mason University, Fairfax, VA",
			hasMap: mapsLink(address || event.location, event.mapsUrl) || undefined
		},
		organizer: clubOrganization(),
		offers: event.rsvpUrl
			? { "@type": "Offer", url: event.rsvpUrl, price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock" }
			: undefined
	};
}

export function articleSchema(options: {
	title: string;
	description: string;
	path: string;
	image?: string;
	author?: string;
	publishedTime?: string | null;
	modifiedTime?: string | null;
	tags?: string[];
}) {
	return {
		"@type": "Article",
		headline: options.title,
		description: options.description || undefined,
		url: absoluteUrl(options.path),
		image: options.image ? [absoluteUrl(options.image)] : undefined,
		author: options.author ? { "@type": "Person", name: options.author } : clubOrganization(),
		publisher: clubOrganization(),
		datePublished: isoDate(options.publishedTime),
		dateModified: isoDate(options.modifiedTime ?? options.publishedTime),
		keywords: options.tags?.length ? options.tags.join(", ") : undefined
	};
}

export function personSchema(options: {
	name: string;
	path: string;
	image?: string;
	description?: string;
	jobTitle?: string;
	links?: string[];
}) {
	return {
		"@type": "Person",
		name: options.name,
		url: absoluteUrl(options.path),
		image: options.image ? absoluteUrl(options.image) : undefined,
		description: options.description || undefined,
		jobTitle: options.jobTitle || undefined,
		sameAs: options.links?.length ? options.links : undefined,
		affiliation: clubOrganization()
	};
}

export function projectSchema(options: {
	name: string;
	description: string;
	path: string;
	image?: string;
	repoUrl?: string;
	createdAt?: string;
}) {
	return {
		"@type": "CreativeWork",
		name: options.name,
		description: options.description || undefined,
		url: absoluteUrl(options.path),
		image: options.image ? absoluteUrl(options.image) : undefined,
		dateCreated: isoDate(options.createdAt),
		codeRepository: options.repoUrl || undefined,
		creator: clubOrganization()
	};
}

export function partnerSchema(options: { name: string; path: string; image?: string; url?: string; description?: string }) {
	return {
		"@type": "Organization",
		name: options.name,
		url: options.url || absoluteUrl(options.path),
		logo: options.image ? absoluteUrl(options.image) : undefined,
		description: options.description || undefined
	};
}
