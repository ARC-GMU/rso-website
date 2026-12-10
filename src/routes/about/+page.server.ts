import { apiRoot } from "$lib/theme/content";
import { loadFaqs } from "$lib/faq";
import { loadSubTeams } from "$lib/subTeams";
import { fetchDiscordMemberCount } from "$lib/discord";
import type { ScheduleEntry } from "$lib/meetings";
import type { PageServerLoad } from "./$types";

export const prerender = false;

type AboutPageSummary = {
	title: string;
	slug: string;
	excerpt: string;
	updatedAt?: string;
	createdAt?: string;
};

async function fetchJson(fetcher: typeof fetch, path: string): Promise<any> {
	try {
		const res = await fetcher(`${apiRoot}${path}`, { cache: "no-store" });
		return res.ok ? await res.json() : null;
	} catch (error) {
		console.error(`Error fetching ${path}:`, error);
		return null;
	}
}

export const load: PageServerLoad = async ({ fetch }) => {
	const [about, pages, faqs, projects, subTeams, events, discordMembers] = await Promise.all([
		fetchJson(fetch, "/public/club/about"),
		fetchJson(fetch, "/public/club/about-pages"),
		loadFaqs(fetch),
		fetchJson(fetch, "/public/club/projects"),
		loadSubTeams(fetch),
		fetchJson(fetch, "/public/club/events"),
		fetchDiscordMemberCount(fetch)
	]);

	return {
		missionStatement: (about?.missionStatement ?? "") as string,
		whatWeDo: (about?.whatWeDo ?? "") as string,
		location: (about?.location ?? "") as string,
		schedule: (events?.schedule ?? []) as ScheduleEntry[],
		pages: (Array.isArray(pages) ? pages : []) as AboutPageSummary[],
		faqs,
		stats: {
			projects: Array.isArray(projects) ? projects.length : 0,
			subTeams: subTeams.length,
			members: discordMembers || Number(about?.memberCount ?? 0)
		}
	};
};
