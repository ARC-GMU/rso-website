<script lang="ts">
	import type { Snippet } from "svelte";
	import Header from "$lib/theme/Header.svelte";
	import Footer from "$lib/theme/Footer.svelte";
	import PageMeta from "$lib/theme/PageMeta.svelte";
	import Breadcrumbs, { type Crumb } from "$lib/theme/Breadcrumbs.svelte";

	let {
		title,
		heading = "",
		description = "",
		image = "",
		crumbs = [],
		jsonLd = null,
		noindex = false,
		children
	}: {
		title: string;
		heading?: string;
		description?: string;
		image?: string;
		crumbs?: Crumb[];
		jsonLd?: Record<string, unknown> | null;
		noindex?: boolean;
		children: Snippet;
	} = $props();
</script>

<PageMeta {title} {description} {image} {jsonLd} {noindex} />

<div class="arc-page">
	<Header />

	<main class="arc-shell py-8 sm:py-12">
		{#if crumbs.length > 0}
			<div class="mb-4">
				<Breadcrumbs {crumbs} />
			</div>
		{/if}
		<h1 class="arc-h1">{(heading || title).toUpperCase()}</h1>

		<div class="mt-6 flex flex-col gap-6 sm:mt-8">
			{@render children()}
		</div>
	</main>

	<Footer />
</div>
