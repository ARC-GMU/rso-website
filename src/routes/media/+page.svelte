<script lang="ts">
	import { onMount } from "svelte";
	import Page from "$lib/theme/Page.svelte";
	import Panel from "$lib/theme/Panel.svelte";
	import MediaTimeline from "$lib/components/MediaTimeline.svelte";
	import MediaGrid from "$lib/components/MediaGrid.svelte";
	import Lightbox, { type LightboxImage } from "$lib/theme/Lightbox.svelte";
	import Skeleton from "$lib/theme/Skeleton.svelte";
	import { apiRoot } from "$lib/theme/content";
	import {
		buildTimeline,
		formatMediaDate,
		toTimelineMedia,
		type TimelineMedia
	} from "$lib/mediaTimeline";

	type MediaFilter = "all" | "image" | "video";

	const filters: { value: MediaFilter; label: string }[] = [
		{ value: "all", label: "ALL" },
		{ value: "image", label: "IMAGES" },
		{ value: "video", label: "VIDEOS" }
	];

	let media = $state<TimelineMedia[]>([]);
	let loading = $state(true);
	let activeFilter = $state<MediaFilter>("all");
	let lightboxIndex = $state<number | null>(null);

	let visibleMedia = $derived(
		activeFilter === "all" ? media : media.filter((item) => item.kind === activeFilter)
	);
	let years = $derived(activeFilter === "all" ? buildTimeline(media) : []);

	let orderedImages = $derived(
		visibleMedia
			.filter((item) => item.kind === "image")
			.sort((a, b) => b.date.getTime() - a.date.getTime())
	);

	let lightboxImages = $derived<LightboxImage[]>(
		orderedImages.map((item) => ({
			src: item.src,
			alt: item.altText,
			caption: item.caption,
			label: formatMediaDate(item).toUpperCase()
		}))
	);

	function openImage(item: TimelineMedia) {
		const index = orderedImages.findIndex((image) => image.src === item.src);
		lightboxIndex = index === -1 ? null : index;
	}

	function filterCount(filter: MediaFilter): number {
		return filter === "all" ? media.length : media.filter((item) => item.kind === filter).length;
	}

	onMount(async () => {
		try {
			const res = await fetch(`${apiRoot}/public/media`, { cache: "no-store" });
			if (res.ok) {
				const data = await res.json();
				media = (data.media || [])
					.map(toTimelineMedia)
					.filter((item: TimelineMedia | null): item is TimelineMedia => item !== null);
			}
		} catch (e) {
			console.error("Error fetching media:", e);
		} finally {
			loading = false;
		}
	});
</script>

<Page title="Media" heading="Media Gallery">
	{#if loading}
		<Skeleton variant="tiles" count={8} />
	{:else}
		<div class="grid grid-cols-3 gap-3 sm:flex sm:flex-wrap">
			{#each filters as filter (filter.value)}
				<button
					class="cursor-pointer border px-4 py-2.5 sm:px-5 text-[13px] font-bold tracking-[0.1em] {activeFilter ===
					filter.value
						? 'border-[var(--arc-ink)] bg-[var(--arc-ink)] text-[var(--arc-invert-text)]'
						: 'border-[var(--arc-line)] bg-[var(--arc-surface)] text-[var(--arc-ink)] hover:border-[var(--arc-accent)]'}"
					onclick={() => (activeFilter = filter.value)}
				>
					{filter.label} ({filterCount(filter.value)})
				</button>
			{/each}
		</div>

		{#if visibleMedia.length === 0}
			<Panel>
				<p class="arc-note">Nothing has been shared here yet.</p>
			</Panel>
		{:else if activeFilter === "all"}
			<MediaTimeline {years} onOpenImage={openImage} />
		{:else}
			<MediaGrid items={visibleMedia} onOpenImage={openImage} />
		{/if}
	{/if}
</Page>

<Lightbox images={lightboxImages} bind:openIndex={lightboxIndex} />
