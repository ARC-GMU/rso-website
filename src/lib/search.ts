import { apiRoot } from "$lib/theme/content";
import { fetchPublishedPosts, stripHtml } from "$lib/blog";
import { loadResourceTree } from "$lib/resources";
import { flattenItems } from "$lib/resourceTree";
import { loadSubTeams, subTeamHref } from "$lib/subTeams";

export type SearchKind = "Project" | "Event" | "Post" | "Resource" | "Member" | "Sub Team" | "Page";

export type SearchEntry = {
	kind: SearchKind;
	title: string;
	summary: string;
	href: string;
	external: boolean;
	keywords: string;
};

export type SearchResult = SearchEntry & { score: number };

const maxResults = 60;
const summaryLength = 160;

async function fetchJson(fetcher: typeof fetch, path: string): Promise<any> {
	try {
		const res = await fetcher(`${apiRoot}${path}`, { cache: "no-store" });
		return res.ok ? await res.json() : null;
	} catch {
		return null;
	}
}

function shorten(text: string): string {
	const plain = stripHtml(text ?? "");
	return plain.length > summaryLength ? `${plain.slice(0, summaryLength).trim()}...` : plain;
}

function projectEntries(projects: any[]): SearchEntry[] {
	return projects.map((project) => {
		const external = Boolean(project.external && project.externalUrl);
		return {
			kind: "Project",
			title: project.name ?? "",
			summary: shorten(project.description),
			href: external ? project.externalUrl : `/projects/${project.slug || project.id}`,
			external,
			keywords: [
				stripHtml(project.description ?? ""),
				...(project.subTeams ?? []).map((team: any) => team.name),
				...(project.requirements ?? [])
			].join(" ")
		};
	});
}

function eventEntries(data: any): SearchEntry[] {
	const seen = new Set<string>();
	const events = [...(data?.upcoming ?? []), ...(data?.past ?? [])].filter((event: any) => {
		if (seen.has(event.id)) return false;
		seen.add(event.id);
		return true;
	});
	return events.map((event: any) => ({
		kind: "Event",
		title: event.title ?? "",
		summary: [event.timeRange, event.location].filter(Boolean).join(" / "),
		href: `/events/${event.id}`,
		external: false,
		keywords: [event.location, stripHtml(event.description ?? ""), ...(event.subTeams ?? []).map((team: any) => team.name)].join(" ")
	}));
}

function postEntries(posts: any[]): SearchEntry[] {
	return posts.map((post) => ({
		kind: "Post",
		title: post.title ?? "",
		summary: shorten(post.excerpt || post.content),
		href: post.externalUrl || `/activity/blog/${post.slug}`,
		external: Boolean(post.externalUrl),
		keywords: [post.author, ...(post.tags ?? []), stripHtml(post.content ?? "")].join(" ")
	}));
}

function memberEntries(teams: any[]): SearchEntry[] {
	const entries: SearchEntry[] = [];
	const seen = new Set<string>();
	for (const team of teams ?? []) {
		for (const member of team.members ?? []) {
			const key = member.slug || member.id;
			if (!key || seen.has(key)) continue;
			seen.add(key);
			entries.push({
				kind: "Member",
				title: member.name ?? "",
				summary: [member.role, team.name].filter(Boolean).join(" / "),
				href: `/team/${key}`,
				external: false,
				keywords: [member.role, team.name, member.major].filter(Boolean).join(" ")
			});
		}
	}
	return entries;
}

function aboutEntries(pages: any[]): SearchEntry[] {
	return (pages ?? []).map((page) => ({
		kind: "Page",
		title: page.title ?? "",
		summary: shorten(page.excerpt || page.content),
		href: `/about/${page.slug}`,
		external: false,
		keywords: stripHtml(page.content ?? "")
	}));
}

const staticPages: SearchEntry[] = [
	{ kind: "Page", title: "FAQ", summary: "Answers for new and prospective members.", href: "/faq", external: false, keywords: "questions join help new members" },
	{ kind: "Page", title: "Lab Safety", summary: "Lab rules, batteries, drones and emergencies.", href: "/safety", external: false, keywords: "safety rules lipo battery soldering drone emergency police ehs trust" },
	{ kind: "Page", title: "Opportunities", summary: "Open projects, competitions, internships and research.", href: "/opportunities", external: false, keywords: "internship job career research competition hackathon recruiting reu oscar summer" },
	{ kind: "Page", title: "Partners and Sponsors", summary: "Our partners, sponsors and sponsorship tiers.", href: "/partners", external: false, keywords: "sponsor sponsorship donate tiers platinum gold silver bronze" },
	{ kind: "Page", title: "Media Gallery", summary: "Photos and videos from the club.", href: "/media", external: false, keywords: "photos videos gallery pictures" },
	{ kind: "Page", title: "Events", summary: "Meeting schedule and upcoming events.", href: "/events", external: false, keywords: "calendar meetings schedule" }
];

export async function buildSearchIndex(fetcher: typeof fetch): Promise<SearchEntry[]> {
	const [projects, events, posts, roster, aboutPages, resources, subTeams] = await Promise.all([
		fetchJson(fetcher, "/public/club/projects"),
		fetchJson(fetcher, "/public/club/events"),
		fetchPublishedPosts(fetcher),
		fetchJson(fetcher, "/roster"),
		fetchJson(fetcher, "/public/club/about-pages"),
		loadResourceTree(fetcher),
		loadSubTeams(fetcher)
	]);

	const resourceEntries: SearchEntry[] = flattenItems(resources).map((item) => ({
		kind: "Resource",
		title: item.title,
		summary: shorten(item.description) || item.folderPath,
		href: item.href,
		external: true,
		keywords: item.folderPath.replace(/\//g, " ")
	}));

	const subTeamEntries: SearchEntry[] = subTeams.map((team) => ({
		kind: "Sub Team",
		title: team.name,
		summary: shorten(team.description),
		href: subTeamHref(team),
		external: false,
		keywords: [team.description, ...team.members.map((member) => member.name)].join(" ")
	}));

	return [
		...projectEntries(Array.isArray(projects) ? projects : []),
		...eventEntries(events),
		...postEntries(posts),
		...memberEntries(Array.isArray(roster) ? roster : []),
		...subTeamEntries,
		...resourceEntries,
		...aboutEntries(Array.isArray(aboutPages) ? aboutPages : []),
		...staticPages
	];
}

function scoreEntry(entry: SearchEntry, terms: string[]): number {
	const title = entry.title.toLowerCase();
	const summary = entry.summary.toLowerCase();
	const keywords = entry.keywords.toLowerCase();

	let score = 0;
	for (const term of terms) {
		if (title === term) score += 20;
		else if (title.startsWith(term)) score += 12;
		else if (title.includes(term)) score += 8;
		else if (summary.includes(term)) score += 4;
		else if (keywords.includes(term)) score += 2;
		else return 0;
	}
	return score;
}

export function searchEntries(entries: SearchEntry[], query: string): SearchResult[] {
	const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
	if (terms.length === 0) return [];

	return entries
		.map((entry) => ({ ...entry, score: scoreEntry(entry, terms) }))
		.filter((result) => result.score > 0)
		.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title))
		.slice(0, maxResults);
}
