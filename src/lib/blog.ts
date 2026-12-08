import { apiRoot } from "$lib/theme/content";

export type BlogPost = {
	id: string;
	title: string;
	slug: string;
	content: string;
	excerpt: string;
	coverImageUrl: string;
	externalUrl: string;
	tags: string[];
	author: string;
	createdAt: string;
	updatedAt?: string;
	publishedAt?: string | null;
};

export type PostLink = { title: string; slug: string };

export type TocEntry = { id: string; text: string; level: number };

const wordsPerMinute = 200;

export function postTime(post: { publishedAt?: string | null; createdAt?: string }): number {
	return new Date(post.publishedAt || post.createdAt || 0).getTime();
}

export function stripHtml(html: string): string {
	return html
		.replace(/<[^>]*>/g, " ")
		.replace(/&nbsp;/g, " ")
		.replace(/\s+/g, " ")
		.trim();
}

export function readingMinutes(html: string): number {
	const words = stripHtml(html).split(" ").filter(Boolean).length;
	return Math.max(1, Math.round(words / wordsPerMinute));
}

function slugifyHeading(text: string): string {
	return (
		text
			.toLowerCase()
			.replace(/&[a-z]+;/g, "")
			.replace(/[^a-z0-9]+/g, "-")
			.replace(/^-+|-+$/g, "") || "section"
	);
}

export function addHeadingAnchors(html: string): { html: string; toc: TocEntry[] } {
	const toc: TocEntry[] = [];
	const usedIds = new Set<string>();

	const anchored = html.replace(
		/<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi,
		(match, level: string, attributes: string, inner: string) => {
			const text = stripHtml(inner);
			if (!text) return match;

			const existingId = attributes.match(/\sid="([^"]+)"/)?.[1];
			let id = existingId ?? slugifyHeading(text);
			if (!existingId) {
				const base = id;
				let suffix = 2;
				while (usedIds.has(id)) id = `${base}-${suffix++}`;
			}
			usedIds.add(id);
			toc.push({ id, text, level: Number(level) });

			const attributesWithId = existingId ? attributes : `${attributes} id="${id}"`;
			return `<h${level}${attributesWithId}>${inner}</h${level}>`;
		}
	);

	return { html: anchored, toc };
}

export async function fetchPublishedPosts(fetcher: typeof fetch): Promise<BlogPost[]> {
	try {
		const res = await fetcher(`${apiRoot}/public/blog`, { cache: "no-store" });
		if (!res.ok) return [];
		const data = await res.json();
		if (!Array.isArray(data)) return [];
		return data.sort((a: BlogPost, b: BlogPost) => postTime(b) - postTime(a));
	} catch (error) {
		console.error("Error fetching blog posts:", error);
		return [];
	}
}

export function neighborPosts(
	posts: BlogPost[],
	slug: string
): { newer: PostLink | null; older: PostLink | null } {
	const local = posts.filter((post) => !post.externalUrl);
	const index = local.findIndex((post) => post.slug === slug);
	if (index === -1) return { newer: null, older: null };

	const toLink = (post: BlogPost | undefined) => (post ? { title: post.title, slug: post.slug } : null);
	return { newer: toLink(local[index - 1]), older: toLink(local[index + 1]) };
}
