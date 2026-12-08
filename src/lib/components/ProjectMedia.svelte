<script lang="ts">
	import Icon from "@iconify/svelte";
	import { optimizedImage } from "$lib/image";

	let {
		images,
		videos,
		captions,
		fallbackAlt,
		onOpenImage
	}: {
		images: string[];
		videos: string[];
		captions: Record<string, string>;
		fallbackAlt: string;
		onOpenImage: (index: number) => void;
	} = $props();
</script>

<div class="grid grid-cols-2 gap-3 md:grid-cols-3">
	{#each images as image, index (image)}
		<figure class="m-0 min-w-0">
			<button
				type="button"
				class="group relative block w-full cursor-zoom-in overflow-hidden border-none bg-transparent p-0"
				aria-label="Open {captions[image] || 'image'}"
				onclick={() => onOpenImage(index)}
			>
				<img
					src={optimizedImage(image, 640)}
					alt={captions[image] || fallbackAlt}
					class="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
					loading="lazy"
					decoding="async"
				/>
				<span
					class="absolute right-2 bottom-2 flex h-8 w-8 items-center justify-center bg-black/55 text-white opacity-0 transition-opacity group-hover:opacity-100"
				>
					<Icon icon="mdi:magnify-plus-outline" class="text-lg" />
				</span>
			</button>
			{#if captions[image]}
				<figcaption class="mt-2 text-[13px] text-[var(--arc-muted)]">{captions[image]}</figcaption>
			{/if}
		</figure>
	{/each}
</div>

{#if videos.length > 0}
	<div class="grid grid-cols-1 gap-3 md:grid-cols-2 {images.length > 0 ? 'mt-3' : ''}">
		{#each videos as video (video)}
			<figure class="m-0 min-w-0">
				<video src={video} controls preload="metadata" class="aspect-video w-full bg-black">
					<track kind="captions" />
				</video>
				{#if captions[video]}
					<figcaption class="mt-2 text-[13px] text-[var(--arc-muted)]">{captions[video]}</figcaption>
				{/if}
			</figure>
		{/each}
	</div>
{/if}
