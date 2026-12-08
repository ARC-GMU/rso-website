<script lang="ts">
	import type { Snippet } from "svelte";
	import Header from "$lib/theme/Header.svelte";
	import Footer from "$lib/theme/Footer.svelte";
	import PageMeta from "$lib/theme/PageMeta.svelte";

	let {
		pageTitle,
		heading,
		subtitle = "",
		children,
		footer
	}: { pageTitle: string; heading: string; subtitle?: string; children: Snippet; footer?: Snippet } = $props();
</script>

<PageMeta title={pageTitle} noindex />

<div class="arc-page">
	<Header />

	<main class="arc-shell flex items-start justify-center py-10 sm:py-16">
		<div class="w-full max-w-[440px]">
			<div class="arc-panel">
				<div class="flex flex-col items-center gap-3 border-b border-[var(--arc-line)] px-6 pt-8 pb-6 text-center">
					<img src="/logos/logooo.png" alt="" width="56" height="56" class="h-14 w-14 object-contain" />
					<h1 class="m-0 text-[22px] font-bold text-[var(--arc-ink)]">{heading}</h1>
					{#if subtitle}
						<p class="m-0 text-[14px] leading-[1.6] text-[var(--arc-muted)]">{subtitle}</p>
					{/if}
				</div>
				<div class="px-6 py-6">
					{@render children()}
				</div>
			</div>
			{#if footer}
				<div class="mt-4 text-center text-[14px] text-[var(--arc-muted)]">
					{@render footer()}
				</div>
			{/if}
		</div>
	</main>

	<Footer />
</div>
