import { loadFaqs } from "$lib/faq";
import type { PageServerLoad } from "./$types";

export const prerender = false;

export const load: PageServerLoad = async ({ fetch }) => {
	return { faqs: await loadFaqs(fetch) };
};
