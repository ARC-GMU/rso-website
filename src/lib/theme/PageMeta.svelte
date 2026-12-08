<script lang="ts" module>
	export type ArticleMeta = {
		publishedTime?: string | null;
		modifiedTime?: string | null;
		author?: string;
		tags?: string[];
	};
</script>

<script lang="ts">
	import { page } from "$app/state";
	import { defaultDescription, defaultShareImage, siteName, siteUrl } from "$lib/theme/content";

	let {
		title = "",
		description = "",
		image = "",
		imageAlt = "",
		type = "website",
		article = null,
		jsonLd = null,
		noindex = false
	}: {
		title?: string;
		description?: string;
		image?: string;
		imageAlt?: string;
		type?: "website" | "article" | "profile";
		article?: ArticleMeta | null;
		jsonLd?: Record<string, unknown> | null;
		noindex?: boolean;
	} = $props();

	const descriptionLimit = 200;

	function absoluteUrl(path: string): string {
		if (/^https?:\/\//.test(path)) return path;
		return `${siteUrl}${path.startsWith("/") ? "" : "/"}${path}`;
	}

	function cleanText(text: string): string {
		return text.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
	}

	function shorten(text: string): string {
		if (text.length <= descriptionLimit) return text;
		return `${text.slice(0, descriptionLimit - 3).replace(/\s+\S*$/, "")}...`;
	}

	function isoDate(value: string | null | undefined): string {
		if (!value) return "";
		const date = new Date(value);
		return Number.isNaN(date.getTime()) ? "" : date.toISOString();
	}

	let fullTitle = $derived(title ? `${title} - ${siteName}` : siteName);
	let summary = $derived(shorten(cleanText(description) || defaultDescription));
	let shareImage = $derived(absoluteUrl(image || defaultShareImage));
	let shareImageAlt = $derived(imageAlt || (image ? title || siteName : `${siteName} logo`));
	let canonicalUrl = $derived(absoluteUrl(page.url.pathname));
	let publishedTime = $derived(isoDate(article?.publishedTime));
	let modifiedTime = $derived(isoDate(article?.modifiedTime));
	let structuredData = $derived(
		jsonLd ? JSON.stringify({ "@context": "https://schema.org", ...jsonLd }).replace(/</g, "\\u003c") : ""
	);
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={summary} />
	<link rel="canonical" href={canonicalUrl} />
	{#if noindex}
		<meta name="robots" content="noindex, nofollow" />
	{/if}

	<meta property="og:site_name" content={siteName} />
	<meta property="og:locale" content="en_US" />
	<meta property="og:type" content={type} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={summary} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:image" content={shareImage} />
	<meta property="og:image:alt" content={shareImageAlt} />

	{#if type === "article" && article}
		{#if publishedTime}
			<meta property="article:published_time" content={publishedTime} />
		{/if}
		{#if modifiedTime}
			<meta property="article:modified_time" content={modifiedTime} />
		{/if}
		{#if article.author}
			<meta property="article:author" content={article.author} />
		{/if}
		{#each article.tags ?? [] as tag}
			<meta property="article:tag" content={tag} />
		{/each}
	{/if}

	<meta name="twitter:card" content={image ? "summary_large_image" : "summary"} />
	<meta name="twitter:title" content={fullTitle} />
	<meta name="twitter:description" content={summary} />
	<meta name="twitter:image" content={shareImage} />
	<meta name="twitter:image:alt" content={shareImageAlt} />

	{#if structuredData}
		{@html `<script type="application/ld+json">${structuredData}</script>`}
	{/if}
</svelte:head>
