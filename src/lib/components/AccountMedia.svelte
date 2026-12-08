<script lang="ts">
	import Icon from "@iconify/svelte";
	import UploadProgress from "$lib/components/UploadProgress.svelte";
	import { deleteMedia, member, uploadMedia, type MemberMedia } from "$lib/memberSession";

	const MAX_ITEMS = 12;

	let fileInput: HTMLInputElement | undefined = $state();
	let caption = $state("");
	let uploading = $state(false);
	let uploadPercent = $state(0);
	let errorMessage = $state("");

	let gallery = $derived(($member?.gallery ?? []) as MemberMedia[]);
	let full = $derived(gallery.length >= MAX_ITEMS);

	async function handleFile(event: Event) {
		const input = event.target as HTMLInputElement;
		const file = input.files?.[0];
		input.value = "";
		if (!file) return;

		errorMessage = "";
		uploading = true;
		uploadPercent = 0;
		try {
			await uploadMedia(file, caption, (percent) => (uploadPercent = percent));
			caption = "";
		} catch (e: any) {
			errorMessage = e.message;
		} finally {
			uploading = false;
		}
	}

	async function remove(item: MemberMedia) {
		if (!confirm("Remove this from your profile?")) return;

		errorMessage = "";
		try {
			await deleteMedia(item.url);
		} catch (e: any) {
			errorMessage = e.message;
		}
	}
</script>

<div class="flex flex-col gap-4 p-4 sm:p-6">
	{#if errorMessage}
		<div class="inline-flex items-center gap-1 text-[13px] font-bold text-[var(--arc-warn)]">
			<Icon icon="mdi:alert-circle-outline" class="text-base" />
			{errorMessage}
		</div>
	{/if}

	<div class="flex flex-col gap-2 sm:flex-row">
		<input
			class="arc-input min-w-0 flex-1"
			type="text"
			bind:value={caption}
			maxlength="200"
			placeholder="Caption for the next upload (optional)"
			aria-label="Caption"
		/>
		<button
			class="arc-btn inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 px-5 py-2.5 disabled:opacity-60"
			onclick={() => fileInput?.click()}
			disabled={uploading || full}
		>
			<Icon icon={uploading ? "mdi:loading" : "mdi:upload"} class="text-base {uploading ? 'animate-spin' : ''}" />
			{uploading ? "UPLOADING" : full ? "PROFILE FULL" : "UPLOAD"}
		</button>
		<input bind:this={fileInput} type="file" accept="image/*,video/*" class="hidden" onchange={handleFile} />
	</div>

	<div class="flex items-center justify-between gap-3 text-[12px] text-[var(--arc-muted-2)]">
		<span>Images and videos show on your public profile.</span>
		<span class="shrink-0 font-bold">{gallery.length}/{MAX_ITEMS}</span>
	</div>

	{#if uploading}
		<UploadProgress percent={uploadPercent} />
	{/if}

	{#if gallery.length === 0}
		<div class="flex flex-col items-center gap-2 border border-dashed border-[var(--arc-line)] px-6 py-10 text-center">
			<Icon icon="mdi:image-multiple-outline" class="text-4xl text-[var(--arc-line)]" />
			<p class="arc-note m-0 text-[14px]">Nothing uploaded yet.</p>
		</div>
	{:else}
		<div class="grid grid-cols-3 gap-2 sm:grid-cols-4">
			{#each gallery as item (item.url)}
				<figure class="group relative m-0 overflow-hidden border border-[var(--arc-line)] bg-black">
					{#if item.type === "video"}
						<video src={item.url} preload="metadata" muted class="aspect-square w-full object-cover"></video>
						<span class="pointer-events-none absolute top-2 left-2 flex h-6 w-6 items-center justify-center bg-black/60 text-white">
							<Icon icon="mdi:play" class="text-sm" />
						</span>
					{:else}
						<img
							src={item.url}
							alt={item.caption || "Member upload"}
							class="aspect-square w-full object-cover"
							loading="lazy"
							decoding="async"
						/>
					{/if}
					{#if item.caption}
						<figcaption class="absolute inset-x-0 bottom-0 truncate bg-black/60 px-2 py-1 text-[11px] text-white">
							{item.caption}
						</figcaption>
					{/if}
					<button
						type="button"
						class="absolute top-2 right-2 flex h-7 w-7 cursor-pointer items-center justify-center border-none bg-black/60 text-white transition-opacity hover:bg-[var(--arc-warn)] focus:opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
						aria-label="Remove"
						title="Remove"
						onclick={() => remove(item)}
					>
						<Icon icon="mdi:trash-can-outline" class="text-sm" />
					</button>
				</figure>
			{/each}
		</div>
	{/if}
</div>
