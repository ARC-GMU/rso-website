<script lang="ts">
	import Icon from "@iconify/svelte";
	import { optimizedImage } from "$lib/image";
	import { authorHref, fullDate, relativeDate } from "$lib/updateFormat";
	import type { ProjectUpdate } from "$lib/memberSession";

	let {
		update,
		mine = false,
		onEdit,
		onDelete,
		onOpenImage
	}: {
		update: ProjectUpdate;
		mine?: boolean;
		onEdit: () => void;
		onDelete: () => void;
		onOpenImage: (index: number) => void;
	} = $props();

	const collapsedHeightPx = 140;

	let expanded = $state(false);
	let bodyHeight = $state(0);
	let isLong = $derived(bodyHeight > collapsedHeightPx);
	let href = $derived(authorHref(update));
	let images = $derived(update.images ?? []);
	let shownImages = $derived(images.slice(0, 4));
	let hiddenImageCount = $derived(images.length - shownImages.length);
</script>

<article class="border border-[var(--arc-line)] bg-[var(--arc-fill)] px-4 py-3">
	<header class="flex items-center gap-2">
		<svelte:element
			this={href ? "a" : "div"}
			{href}
			class="group flex min-w-0 flex-1 items-center gap-2 no-underline"
		>
			{#if update.authorPhotoUrl}
				<img
					src={optimizedImage(update.authorPhotoUrl, 256)}
					alt=""
					class="h-6 w-6 shrink-0 rounded-full border border-[var(--arc-line)] object-cover"
					loading="lazy"
					decoding="async"
				/>
			{:else}
				<span
					class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--arc-line)] bg-[var(--arc-surface)]"
				>
					<Icon
						icon={update.authorSubTeamId ? "mdi:account-multiple" : "mdi:account"}
						class="text-[13px] text-[var(--arc-muted)]"
					/>
				</span>
			{/if}
			<span
				class="min-w-0 truncate text-[13px] font-bold text-[var(--arc-ink-2)] {href ? 'group-hover:text-[var(--arc-accent)]' : ''}"
			>
				{update.author || "ARC"}
			</span>
			<span class="shrink-0 text-[var(--arc-faint)]">/</span>
			<time datetime={update.postedAt} title={fullDate(update.postedAt)} class="shrink-0 text-[12px] text-[var(--arc-muted-2)]">
				{relativeDate(update.postedAt)}
			</time>
		</svelte:element>

		{#if mine}
			<div class="flex shrink-0 items-center gap-1">
				<button type="button" class="arc-icon-btn h-7 w-7" aria-label="Edit update" title="Edit" onclick={onEdit}>
					<Icon icon="mdi:pencil-outline" class="text-base" />
				</button>
				<button
					type="button"
					class="arc-icon-btn h-7 w-7 hover:border-[var(--arc-warn)] hover:bg-[var(--arc-warn)]"
					aria-label="Delete update"
					title="Delete"
					onclick={onDelete}
				>
					<Icon icon="mdi:trash-can-outline" class="text-base" />
				</button>
			</div>
		{/if}
	</header>

	<div class="mt-2">
		<h3 class="m-0 text-[15px] font-bold text-[var(--arc-ink)]">{update.title}</h3>

		{#if update.body}
			<div class="relative mt-1">
				<div
					class="overflow-hidden"
					style={isLong && !expanded ? `max-height: ${collapsedHeightPx}px` : ""}
				>
					<div
						bind:clientHeight={bodyHeight}
						class="prose prose-sm max-w-none text-[14px] text-[var(--arc-ink-2)] prose-p:my-1 prose-ul:my-1 prose-li:my-0"
					>
						{@html update.body}
					</div>
				</div>
				{#if isLong && !expanded}
					<div
						class="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[var(--arc-fill)] to-transparent"
					></div>
				{/if}
			</div>
			{#if isLong}
				<button
					type="button"
					class="mt-1 inline-flex cursor-pointer items-center gap-1 border-none bg-transparent p-0 text-[12px] font-bold tracking-[0.08em] text-[var(--arc-accent)] hover:underline"
					onclick={() => (expanded = !expanded)}
				>
					{expanded ? "SHOW LESS" : "SHOW MORE"}
					<Icon icon={expanded ? "mdi:chevron-up" : "mdi:chevron-down"} class="text-base" />
				</button>
			{/if}
		{/if}

		{#if shownImages.length > 0}
			<div class="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
				{#each shownImages as image, index (image)}
					<button
						type="button"
						class="group relative block cursor-zoom-in overflow-hidden border border-[var(--arc-line)] bg-transparent p-0"
						aria-label="Open image {index + 1}"
						onclick={() => onOpenImage(index)}
					>
						<img
							src={optimizedImage(image, 384)}
							alt={update.title}
							class="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
							loading="lazy"
							decoding="async"
						/>
						{#if index === shownImages.length - 1 && hiddenImageCount > 0}
							<span class="absolute inset-0 flex items-center justify-center bg-black/55 text-[20px] font-bold text-white">
								+{hiddenImageCount}
							</span>
						{/if}
					</button>
				{/each}
			</div>
		{/if}
	</div>
</article>
