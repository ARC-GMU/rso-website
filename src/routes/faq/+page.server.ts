import { apiRoot } from "$lib/theme/content";
import { loadFaqs } from "$lib/faq";
import type { ScheduleEntry } from "$lib/meetings";
import type { PageServerLoad } from "./$types";

export const prerender = false;

async function loadSchedule(fetcher: typeof fetch): Promise<ScheduleEntry[]> {
	try {
		const res = await fetcher(`${apiRoot}/public/club/events`, { cache: "no-store" });
		if (!res.ok) return [];
		const data = await res.json();
		return Array.isArray(data?.schedule) ? data.schedule : [];
	} catch (error) {
		console.error("Error fetching meeting schedule:", error);
		return [];
	}
}

export const load: PageServerLoad = async ({ fetch }) => {
	const [faqs, schedule] = await Promise.all([loadFaqs(fetch), loadSchedule(fetch)]);
	return { faqs, schedule };
};
