import { loadResourceTree } from "$lib/resources";
import type { PageServerLoad } from "./$types";

export const prerender = false;

export const load: PageServerLoad = async ({ fetch }) => {
	return { root: await loadResourceTree(fetch) };
};
