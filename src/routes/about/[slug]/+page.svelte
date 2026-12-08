<script lang="ts">
	import Header from "$lib/theme/Header.svelte";
	import Footer from "$lib/theme/Footer.svelte";
	import PageMeta from "$lib/theme/PageMeta.svelte";
	import { articleSchema } from "$lib/structuredData";
	import Breadcrumbs from "$lib/theme/Breadcrumbs.svelte";
	import type { PageData } from "./$types";

	let { data }: { data: PageData } = $props();

	function formatDate(dateString: string) {
		return new Date(dateString).toLocaleDateString("en-US", {
			year: "numeric",
			month: "long",
			day: "numeric",
			timeZone: "America/New_York"
		});
	}
</script>

<PageMeta
	title={data.page.title}
	description={data.page.excerpt || data.page.content || data.page.title}
	type="article"
	article={{ publishedTime: data.page.createdAt, modifiedTime: data.page.updatedAt, author: data.page.author }}
	jsonLd={articleSchema({
		title: data.page.title,
		description: data.page.excerpt || data.page.title,
		path: `/about/${data.page.slug}`,
		author: data.page.author,
		publishedTime: data.page.createdAt,
		modifiedTime: data.page.updatedAt
	})}
/>

<div class="arc-page">
	<Header />

	<main class="arc-shell py-8 sm:py-12">
		<Breadcrumbs crumbs={[{ label: "About", href: "/about" }, { label: data.page.title }]} />

		<article class="arc-panel mt-6">
			<div class="p-5 sm:p-8 md:p-10">
				<h1 class="arc-h1">{data.page.title}</h1>

				<div class="arc-label mt-4">
					{formatDate(data.page.updatedAt || data.page.createdAt)} / {data.page.author}
				</div>

				<div
					class="prose prose-sm md:prose-base mt-8 max-w-none border-t border-[var(--arc-line-soft)] pt-8 text-[var(--arc-ink-2)]"
				>
					{@html data.page.content}
				</div>
			</div>
		</article>
	</main>

	<Footer />
</div>
