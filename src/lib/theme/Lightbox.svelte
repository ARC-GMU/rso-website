<script lang="ts" module>
	export type LightboxImage = { src: string; alt: string; caption?: string; label?: string };
</script>

<script lang="ts">
	import Icon from "@iconify/svelte";

	let {
		images,
		openIndex = $bindable(null)
	}: { images: LightboxImage[]; openIndex: number | null } = $props();

	let current = $derived(openIndex === null ? null : images[openIndex]);
	let hasMany = $derived(images.length > 1);

	function close() {
		openIndex = null;
	}

	function step(direction: number) {
		if (openIndex === null || images.length === 0) return;
		openIndex = (openIndex + direction + images.length) % images.length;
	}

	function handleKey(event: KeyboardEvent) {
		if (openIndex === null) return;
		if (event.key === "Escape") close();
		if (event.key === "ArrowLeft") step(-1);
		if (event.key === "ArrowRight") step(1);
	}

	const navButtonClass =
		"absolute top-1/2 z-50 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center border border-white/30 bg-black/50 text-white hover:bg-black/80";
</script>

<svelte:window onkeydown={handleKey} />

{#if current}
	<div
		class="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
		role="dialog"
		aria-modal="true"
		aria-label="Image viewer"
	>
		<button
			class="absolute inset-0 h-full w-full cursor-pointer border-none bg-transparent"
			aria-label="Close image"
			onclick={close}
		></button>

		<div class="absolute top-4 right-4 left-4 z-50 flex items-center justify-between text-white">
			<span class="text-[12px] font-bold tracking-[0.1em]">
				{#if hasMany}{(openIndex ?? 0) + 1} / {images.length}{/if}
			</span>
			<button
				class="cursor-pointer border-none bg-transparent px-3 py-2 text-[13px] font-bold tracking-[0.1em] text-white hover:text-[#a3d9b8]"
				onclick={close}
			>
				CLOSE
			</button>
		</div>

		{#if hasMany}
			<button class="{navButtonClass} left-2 sm:left-6" aria-label="Previous image" onclick={() => step(-1)}>
				<Icon icon="mdi:chevron-left" class="text-3xl" />
			</button>
			<button class="{navButtonClass} right-2 sm:right-6" aria-label="Next image" onclick={() => step(1)}>
				<Icon icon="mdi:chevron-right" class="text-3xl" />
			</button>
		{/if}

		<figure class="pointer-events-none m-0 flex max-w-full flex-col items-center">
			<img src={current.src} alt={current.alt} class="max-h-[78vh] w-auto max-w-full object-contain" decoding="async" />
			{#if current.label || current.caption}
				<figcaption class="mt-3 flex max-w-2xl flex-col items-center gap-1 text-center text-white">
					{#if current.label}
						<span class="text-[12px] font-bold tracking-[0.1em] text-[#a3d9b8]">{current.label}</span>
					{/if}
					{#if current.caption}
						<span class="text-[14px]">{current.caption}</span>
					{/if}
				</figcaption>
			{/if}
		</figure>
	</div>
{/if}
