import { error, isHttpError } from "@sveltejs/kit";
import { apiRoot } from "$lib/theme/content";
import { addHeadingAnchors, fetchPublishedPosts, neighborPosts, readingMinutes } from "$lib/blog";
import type { PageServerLoad } from "./$types";

export const prerender = false;

export const load: PageServerLoad = async ({ params, fetch }) => {
	try {
		const [res, allPosts] = await Promise.all([
			fetch(`${apiRoot}/public/blog?slug=${encodeURIComponent(params.slug)}`),
			fetchPublishedPosts(fetch)
		]);

		if (!res.ok) {
			if (res.status === 404) error(404, "Blog post not found");
			throw new Error("Failed to fetch blog post");
		}

		const data = await res.json();
		const post = Array.isArray(data) ? data[0] : data;
		if (!post) error(404, "Blog post not found");

		const { html, toc } = addHeadingAnchors(post.content ?? "");

		return {
			post: { ...post, content: html },
			toc,
			minutesToRead: readingMinutes(post.content ?? ""),
			...neighborPosts(allPosts, post.slug)
		};
	} catch (err) {
		if (isHttpError(err)) throw err;
		console.error("Error fetching blog post:", err);
		error(500, "Internal Server Error");
	}
};
