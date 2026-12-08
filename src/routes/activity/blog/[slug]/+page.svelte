<script lang="ts">
	import { optimizedImage, optimizedSrcset } from "$lib/image";
	import Icon from "@iconify/svelte";
	import Header from "$lib/theme/Header.svelte";
	import Footer from "$lib/theme/Footer.svelte";
	import PageMeta from "$lib/theme/PageMeta.svelte";
	import { articleSchema } from "$lib/structuredData";
	import Breadcrumbs from "$lib/theme/Breadcrumbs.svelte";
	import CopyLinkButton from "$lib/theme/CopyLinkButton.svelte";
	import { stripHtml, type BlogPost, type PostLink, type TocEntry } from "$lib/blog";

	let {
		data
	}: {
		data: {
			post: BlogPost;
			toc: TocEntry[];
			minutesToRead: number;
			newer: PostLink | null;
			older: PostLink | null;
		};
	} = $props();

	let post = $derived(data.post);
	let showToc = $derived(data.toc.length >= 2);
	let description = $derived(post.excerpt || stripHtml(post.content ?? "").slice(0, 200));

	function formatDate(dateText: string) {
		return new Date(dateText).toLocaleDateString("en-US", {
			year: "numeric",
			month: "long",
			day: "numeric",
			timeZone: "America/New_York"
		});
	}
</script>

<PageMeta
	title={post.title}
	{description}
	image={post.coverImageUrl}
	imageAlt={post.title}
	type="article"
	article={{
		publishedTime: post.publishedAt || post.createdAt,
		modifiedTime: post.updatedAt,
		author: post.author,
		tags: post.tags
	}}
	jsonLd={articleSchema({
		title: post.title,
		description,
		path: `/activity/blog/${post.slug}`,
		image: post.coverImageUrl,
		author: post.author,
		publishedTime: post.publishedAt || post.createdAt,
		modifiedTime: post.updatedAt,
		tags: post.tags
	})}
/>

<div class="arc-page">
	<Header />

	<main class="arc-shell py-8 sm:py-12">
		<Breadcrumbs crumbs={[{ label: "Activity", href: "/activity" }, { label: post.title }]} />

		<article class="arc-panel mt-6">
			{#if post.coverImageUrl}
				<div class="h-64 w-full overflow-hidden border-b border-[var(--arc-line)] md:h-96">
					<img
						src={optimizedImage(post.coverImageUrl, 1920)}
						srcset={optimizedSrcset(post.coverImageUrl, 1920)}
						sizes="(min-width: 1120px) 1120px, 100vw"
						alt={post.title}
						class="h-full w-full object-cover"
						fetchpriority="high"
						decoding="async"
					/>
				</div>
			{/if}

			<div class="p-5 sm:p-8 md:p-10">
				<h1 class="arc-h1">{post.title}</h1>

				<div class="arc-label mt-4 flex flex-wrap items-center gap-x-2 gap-y-1">
					<span>{formatDate(post.publishedAt || post.createdAt)}</span>
					{#if post.author}
						<span class="text-[var(--arc-faint)]">/</span>
						<span>{post.author}</span>
					{/if}
					<span class="text-[var(--arc-faint)]">/</span>
					<span>{data.minutesToRead} MIN READ</span>
				</div>

				{#if post.tags && post.tags.length > 0}
					<div class="mt-4 flex flex-wrap gap-2">
						{#each post.tags as tag}
							<a
								href="/activity?tag={encodeURIComponent(tag)}"
								class="arc-tag no-underline hover:border-[var(--arc-accent)] hover:text-[var(--arc-accent)]"
							>
								#{tag.toUpperCase()}
							</a>
						{/each}
					</div>
				{/if}

				<div class="mt-6 flex flex-wrap gap-3">
					{#if post.externalUrl}
						<a href={post.externalUrl} target="_blank" rel="noopener noreferrer" class="arc-btn">
							READ ON EXTERNAL SITE
						</a>
					{/if}
					<CopyLinkButton />
				</div>

				<div
					class="mt-8 grid grid-cols-1 gap-8 border-t border-[var(--arc-line-soft)] pt-8 {showToc
						? 'lg:grid-cols-[minmax(0,1fr)_240px]'
						: ''}"
				>
					{#if showToc}
						<nav
							aria-label="Table of contents"
							class="border border-[var(--arc-line)] bg-[var(--arc-fill)] p-4 lg:sticky lg:top-24 lg:order-2 lg:self-start"
						>
							<div class="arc-label">ON THIS PAGE</div>
							<ol class="m-0 mt-3 flex list-none flex-col gap-2 p-0">
								{#each data.toc as entry (entry.id)}
									<li class={entry.level === 3 ? "pl-4" : ""}>
										<a
											href="#{entry.id}"
											class="text-[13px] font-medium text-[var(--arc-ink-2)] no-underline hover:text-[var(--arc-accent)]"
										>
											{entry.text}
										</a>
									</li>
								{/each}
							</ol>
						</nav>
					{/if}

					<div
						class="prose prose-sm md:prose-base min-w-0 max-w-none text-[var(--arc-ink-2)] [&_h2]:scroll-mt-24 [&_h3]:scroll-mt-24"
					>
						{@html post.content}
					</div>
				</div>
			</div>
		</article>

		{#if data.newer || data.older}
			<nav aria-label="More posts" class="mt-6 grid grid-cols-1 gap-[2px] border-2 border-[var(--arc-line)] bg-[var(--arc-line)] sm:grid-cols-2">
				{#if data.older}
					<a
						href="/activity/blog/{data.older.slug}"
						class="flex min-w-0 flex-col gap-1 bg-[var(--arc-surface)] p-5 no-underline hover:bg-[var(--arc-fill)]"
					>
						<span class="arc-label inline-flex items-center gap-1">
							<Icon icon="mdi:chevron-left" class="text-base" />
							PREVIOUS POST
						</span>
						<span class="truncate text-[15px] font-bold text-[var(--arc-ink)]">{data.older.title}</span>
					</a>
				{:else}
					<div class="hidden bg-[var(--arc-surface)] sm:block"></div>
				{/if}
				{#if data.newer}
					<a
						href="/activity/blog/{data.newer.slug}"
						class="flex min-w-0 flex-col items-end gap-1 bg-[var(--arc-surface)] p-5 text-right no-underline hover:bg-[var(--arc-fill)]"
					>
						<span class="arc-label inline-flex items-center gap-1">
							NEXT POST
							<Icon icon="mdi:chevron-right" class="text-base" />
						</span>
						<span class="max-w-full truncate text-[15px] font-bold text-[var(--arc-ink)]">
							{data.newer.title}
						</span>
					</a>
				{/if}
			</nav>
		{/if}
	</main>

	<Footer />
</div>
