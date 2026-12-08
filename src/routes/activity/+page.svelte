<script lang="ts">
	import { optimizedImage } from "$lib/image";
	import Icon from "@iconify/svelte";
	import Page from "$lib/theme/Page.svelte";
	import Panel from "$lib/theme/Panel.svelte";
	import FilterBar from "$lib/theme/FilterBar.svelte";
	import FilterSegment from "$lib/theme/FilterSegment.svelte";
	import FilterSelect from "$lib/theme/FilterSelect.svelte";
	import type { FilterOption } from "$lib/theme/filters";
	import { page } from "$app/state";
	import { replaceState } from "$app/navigation";
	import type { PageData } from "./$types";

	const anyTag = "";

	type ActivityCard = {
		key: string;
		kind: "post" | "update";
		title: string;
		summary: string;
		image: string;
		href: string;
		external: boolean;
		meta: string;
		date: number;
		tags: string[];
	};

	let { data }: { data: PageData } = $props();

	function stripHtml(html: string): string {
		return html
			.replace(/<[^>]*>/g, " ")
			.replace(/\s+/g, " ")
			.trim();
	}

	function formatDate(value: string | number) {
		if (!value) return "";
		return new Date(value).toLocaleDateString("en-US", {
			year: "numeric",
			month: "long",
			day: "numeric",
			timeZone: "America/New_York"
		});
	}

	function postCard(post: any): ActivityCard {
		const posted = post.publishedAt || post.createdAt;
		return {
			key: `post-${post.id ?? post.slug}`,
			kind: "post",
			title: post.title ?? "",
			summary: post.excerpt || stripHtml(post.content ?? ""),
			image: post.coverImageUrl ?? "",
			href: post.externalUrl || `/activity/blog/${post.slug}`,
			external: Boolean(post.externalUrl),
			meta: [formatDate(posted), post.author].filter(Boolean).join(" / "),
			date: new Date(posted || 0).getTime(),
			tags: Array.isArray(post.tags) ? post.tags.filter(Boolean) : []
		};
	}

	function updateCard(update: any): ActivityCard {
		return {
			key: `update-${update.id}`,
			kind: "update",
			title: update.title ?? "",
			summary: stripHtml(update.body ?? ""),
			image: (update.images ?? [])[0] ?? "",
			href: `/projects/${update.projectSlug || update.projectId}`,
			external: false,
			meta: [formatDate(update.postedAt), update.author].filter(Boolean).join(" / "),
			date: new Date(update.postedAt || 0).getTime(),
			tags: []
		};
	}

	let cards = $derived(
		[
			...(data.posts ?? []).map(postCard),
			...(data.updates ?? []).map(updateCard)
		].sort((a, b) => b.date - a.date)
	);

	let kindFilter = $state("all");
	let tagFilter = $state((page.url.searchParams.get("tag") ?? anyTag).toLowerCase());

	const kindOptions: FilterOption[] = [
		{ value: "all", label: "Everything" },
		{ value: "post", label: "Blog" },
		{ value: "update", label: "Updates" }
	];

	let tagOptions = $derived.by<FilterOption[]>(() => {
		const counts = new Map<string, number>();
		for (const card of cards) {
			for (const tag of card.tags) counts.set(tag.toLowerCase(), (counts.get(tag.toLowerCase()) ?? 0) + 1);
		}
		const options = [...counts].map(([value, count]) => ({ value, label: `#${value}`, count }));
		options.sort((a, b) => (b.count ?? 0) - (a.count ?? 0) || a.value.localeCompare(b.value));
		return [{ value: anyTag, label: "All Tags" }, ...options];
	});

	let visibleCards = $derived(
		cards.filter((card) => {
			if (kindFilter !== "all" && card.kind !== kindFilter) return false;
			if (tagFilter && !card.tags.some((tag) => tag.toLowerCase() === tagFilter)) return false;
			return true;
		})
	);

	$effect(() => {
		const url = new URL(page.url);
		if (tagFilter) url.searchParams.set("tag", tagFilter);
		else url.searchParams.delete("tag");
		if (url.search === page.url.search) return;
		try {
			replaceState(url, {});
		} catch {
			return;
		}
	});

	let projectNames = $derived(
		new Map((data.updates ?? []).map((update: any) => [`update-${update.id}`, update.projectName]))
	);
</script>

<Page title="Activity" description="Blog posts and project updates from the Autonomous Robotics Club.">
	{#if cards.length === 0}
		<Panel>
			<p class="arc-note">Nothing posted yet.</p>
		</Panel>
	{:else}
		<FilterBar
			resultLabel="SHOWING {visibleCards.length} OF {cards.length}"
			canClear={kindFilter !== "all" || tagFilter !== anyTag}
			onClear={() => {
				kindFilter = "all";
				tagFilter = anyTag;
			}}
		>
			<FilterSegment label="SHOW" options={kindOptions} bind:selected={kindFilter} />
			{#if tagOptions.length > 1}
				<FilterSelect label="TAG" options={tagOptions} bind:selected={tagFilter} />
			{/if}
		</FilterBar>

		<Panel title="LATEST FROM THE CLUB">
			{#snippet action()}
				<a href="/rss.xml" class="arc-link inline-flex items-center gap-1">
					<Icon icon="mdi:rss" class="text-base" />
					RSS FEED
				</a>
			{/snippet}
			{#if visibleCards.length === 0}
				<p class="arc-note">Nothing matches these filters.</p>
			{/if}
			<div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
				{#each visibleCards as card (card.key)}
					<a
						href={card.href}
						target={card.external ? "_blank" : undefined}
						rel={card.external ? "noopener noreferrer" : undefined}
						class="flex min-w-0 flex-col border border-[var(--arc-line)] bg-[var(--arc-fill)] no-underline hover:border-[var(--arc-accent)]"
					>
						{#if card.image}
							<img
								src={optimizedImage(card.image, 640)}
								alt={card.title}
								class="h-44 w-full border-b border-[var(--arc-line)] object-cover"
								loading="lazy"
								decoding="async"
							/>
						{:else}
							<div
								class="flex h-44 w-full items-center justify-center border-b border-[var(--arc-line)] bg-[var(--arc-surface)]"
							>
								<Icon
									icon={card.kind === "post" ? "mdi:text-box-outline" : "mdi:bullhorn-outline"}
									class="h-12 w-12 text-[var(--arc-line)]"
								/>
							</div>
						{/if}

						<div class="flex flex-1 flex-col gap-2 p-5">
							<div class="flex flex-wrap items-center gap-2">
								<span
									class="border px-2 py-0.5 text-[11px] font-bold tracking-[0.1em] {card.kind ===
									'post'
										? 'border-[var(--arc-line)] text-[var(--arc-muted)]'
										: 'border-[var(--arc-accent)] text-[var(--arc-accent)]'}"
								>
									{card.kind === "post" ? "BLOG" : "PROJECT UPDATE"}
								</span>
								{#if card.kind === "update" && projectNames.get(card.key)}
									<span class="arc-label text-[var(--arc-muted)]">
										{projectNames.get(card.key)}
									</span>
								{/if}
							</div>

							<div class="arc-h3 text-lg text-[var(--arc-ink)]">{card.title}</div>
							<div class="arc-label text-[var(--arc-muted-2)]">{card.meta}</div>
							{#if card.tags.length > 0}
								<div class="text-[12px] font-bold text-[var(--arc-accent)]">
									{card.tags.map((tag) => `#${tag.toLowerCase()}`).join(" ")}
								</div>
							{/if}

							{#if card.summary}
								<p class="arc-note line-clamp-3 flex-1">{card.summary}</p>
							{:else}
								<div class="flex-1"></div>
							{/if}

							<span class="arc-link mt-2 inline-flex items-center gap-1">
								{card.kind === "post" ? "READ POST" : "VIEW PROJECT"}
								<Icon icon="mdi:chevron-right" class="text-base" />
							</span>
						</div>
					</a>
				{/each}
			</div>
		</Panel>
	{/if}
</Page>
