import { buildSearchIndex, searchEntries } from "$lib/search";
import type { PageServerLoad } from "./$types";

export const prerender = false;

export const load: PageServerLoad = async ({ url, fetch }) => {
	const query = (url.searchParams.get("q") ?? "").trim();
	if (!query) return { query, results: [] };

	const index = await buildSearchIndex(fetch);
	return { query, results: searchEntries(index, query) };
};
