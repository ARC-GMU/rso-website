<script lang="ts">
	import Icon from "@iconify/svelte";
	import Page from "$lib/theme/Page.svelte";
	import Panel from "$lib/theme/Panel.svelte";
	import SearchForm from "$lib/theme/SearchForm.svelte";
	import type { SearchKind, SearchResult } from "$lib/search";

	let { data }: { data: { query: string; results: SearchResult[] } } = $props();

	const kindIcons: Record<SearchKind, string> = {
		Project: "mdi:folder-outline",
		Event: "mdi:calendar-outline",
		Post: "mdi:text-box-outline",
		Resource: "mdi:book-open-outline",
		Member: "mdi:account-outline",
		"Sub Team": "mdi:account-multiple-outline",
		Page: "mdi:file-document-outline"
	};
</script>

<Page title="Search" noindex description="Search projects, events, posts, resources and members of the Autonomous Robotics Club.">
	<SearchForm query={data.query} autofocus />

	{#if data.query}
		<Panel title={`RESULTS FOR "${data.query.toUpperCase()}"`} flush>
			{#if data.results.length === 0}
				<p class="arc-table-empty">
					Nothing matched. Try fewer or different words.
				</p>
			{:else}
				<ul class="m-0 flex list-none flex-col divide-y divide-[var(--arc-line-soft)] p-0">
					{#each data.results as result, index (`${result.kind}-${result.href}-${index}`)}
						<li>
							<a
								href={result.href}
								target={result.external ? "_blank" : undefined}
								rel={result.external ? "noopener noreferrer" : undefined}
								class="flex items-start gap-4 px-4 py-4 no-underline hover:bg-[var(--arc-fill)] sm:px-6"
							>
								<Icon icon={kindIcons[result.kind]} class="mt-0.5 shrink-0 text-xl text-[var(--arc-accent)]" />
								<div class="min-w-0 flex-1">
									<div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
										<span class="text-[15px] font-bold text-[var(--arc-ink)]">{result.title}</span>
										<span class="arc-label text-[11px]">{result.kind.toUpperCase()}</span>
									</div>
									{#if result.summary}
										<p class="arc-note m-0 mt-1 line-clamp-2 text-[14px]">{result.summary}</p>
									{/if}
								</div>
								{#if result.external}
									<Icon icon="mdi:open-in-new" class="mt-1 shrink-0 text-base text-[var(--arc-muted)]" />
								{/if}
							</a>
						</li>
					{/each}
				</ul>
			{/if}
		</Panel>
	{/if}
</Page>
