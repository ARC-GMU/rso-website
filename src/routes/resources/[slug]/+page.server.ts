import { redirect } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";

export const prerender = false;

export const load: PageServerLoad = async ({ params }) => {
	redirect(308, `/resources?folder=${encodeURIComponent(params.slug)}`);
};
