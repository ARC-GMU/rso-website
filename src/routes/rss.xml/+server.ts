import { fetchPublishedPosts, postTime, stripHtml } from "$lib/blog";
import { defaultDescription, siteName, siteUrl } from "$lib/theme/content";
import type { RequestHandler } from "./$types";

export const prerender = false;

const maxItems = 30;

function escapeXml(text: string): string {
	return text
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&apos;");
}

export const GET: RequestHandler = async ({ fetch }) => {
	const posts = (await fetchPublishedPosts(fetch)).slice(0, maxItems);

	const items = posts
		.map((post) => {
			const link = post.externalUrl || `${siteUrl}/activity/blog/${post.slug}`;
			const summary = post.excerpt || stripHtml(post.content ?? "").slice(0, 300);
			const categories = (post.tags ?? [])
				.map((tag) => `<category>${escapeXml(tag)}</category>`)
				.join("");
			return [
				"<item>",
				`<title>${escapeXml(post.title)}</title>`,
				`<link>${escapeXml(link)}</link>`,
				`<guid isPermaLink="false">${escapeXml(post.id || post.slug)}</guid>`,
				`<pubDate>${new Date(postTime(post)).toUTCString()}</pubDate>`,
				post.author ? `<dc:creator>${escapeXml(post.author)}</dc:creator>` : "",
				`<description>${escapeXml(summary)}</description>`,
				categories,
				"</item>"
			].join("");
		})
		.join("\n");

	const latest = posts.length > 0 ? new Date(postTime(posts[0])).toUTCString() : new Date().toUTCString();

	const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
<channel>
<title>${escapeXml(siteName)}</title>
<link>${siteUrl}/activity</link>
<description>${escapeXml(defaultDescription)}</description>
<language>en-us</language>
<lastBuildDate>${latest}</lastBuildDate>
<atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml" />
${items}
</channel>
</rss>`;

	return new Response(feed, {
		headers: {
			"Content-Type": "application/rss+xml; charset=utf-8",
			"Cache-Control": "public, max-age=900"
		}
	});
};
