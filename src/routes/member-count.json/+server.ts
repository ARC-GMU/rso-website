import { json } from "@sveltejs/kit";
import { fetchDiscordMemberCount } from "$lib/discord";
import { apiRoot } from "$lib/theme/content";
import type { RequestHandler } from "./$types";

export const prerender = false;

async function directoryCount(fetcher: typeof fetch): Promise<number> {
	try {
		const res = await fetcher(`${apiRoot}/public/club/about`);
		if (!res.ok) return 0;
		return Number((await res.json())?.memberCount ?? 0);
	} catch {
		return 0;
	}
}

export const GET: RequestHandler = async ({ fetch }) => {
	const members = (await fetchDiscordMemberCount(fetch)) || (await directoryCount(fetch));
	return json({ members }, { headers: { "Cache-Control": "public, max-age=600" } });
};
