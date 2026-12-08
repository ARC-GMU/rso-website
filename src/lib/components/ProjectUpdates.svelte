<script lang="ts">
	import Icon from "@iconify/svelte";
	import { invalidateAll } from "$app/navigation";
	import Lightbox, { type LightboxImage } from "$lib/theme/Lightbox.svelte";
	import UpdateCard from "$lib/components/UpdateCard.svelte";
	import UpdateComposer from "$lib/components/UpdateComposer.svelte";
	import { deleteProjectUpdate, member, type ProjectUpdate } from "$lib/memberSession";

	let {
		projectId,
		projectSubTeamIds = [],
		updates = [],
		canPost = false
	}: { projectId: string; projectSubTeamIds?: string[]; updates?: ProjectUpdate[]; canPost?: boolean } = $props();

	const initiallyShown = 5;

	let composing = $state(false);
	let editing = $state<ProjectUpdate | null>(null);
	let showAll = $state(false);
	let errorMessage = $state("");
	let lightboxImages = $state<LightboxImage[]>([]);
	let lightboxIndex = $state<number | null>(null);

	let visibleUpdates = $derived(showAll ? updates : updates.slice(0, initiallyShown));

	function isMine(update: ProjectUpdate) {
		return Boolean($member?.id) && update.authorMemberId === $member?.id;
	}

	function startPost() {
		editing = null;
		composing = true;
	}

	function startEdit(update: ProjectUpdate) {
		editing = update;
		composing = true;
	}

	function closeComposer() {
		composing = false;
		editing = null;
	}

	async function finishComposer() {
		closeComposer();
		await invalidateAll();
	}

	async function remove(update: ProjectUpdate) {
		if (!confirm(`Delete your update "${update.title}"?`)) return;
		errorMessage = "";
		try {
			await deleteProjectUpdate(update.id);
			await invalidateAll();
		} catch (e: any) {
			errorMessage = e.message;
		}
	}

	function openImage(update: ProjectUpdate, index: number) {
		lightboxImages = (update.images ?? []).map((src) => ({ src, alt: update.title, caption: update.title }));
		lightboxIndex = index;
	}
</script>

<section class="bg-[var(--arc-surface)] p-5 sm:p-8 md:col-span-6">
	<div class="flex flex-wrap items-center justify-between gap-4">
		<h2 class="arc-h2 flex items-center gap-3">
			UPDATES
			{#if updates.length > 0}
				<span class="arc-tag">{updates.length}</span>
			{/if}
		</h2>
		{#if canPost && !composing}
			<button class="arc-btn-small inline-flex cursor-pointer items-center gap-2" onclick={startPost}>
				<Icon icon="mdi:plus" class="text-base" />
				POST AN UPDATE
			</button>
		{/if}
	</div>

	{#if errorMessage}
		<div class="mt-4 text-[14px] font-bold text-[var(--arc-warn)]">{errorMessage}</div>
	{/if}

	{#if canPost && composing}
		<div class="mt-6">
			{#key editing?.id ?? "new"}
				<UpdateComposer {projectId} {projectSubTeamIds} {editing} onDone={finishComposer} onCancel={closeComposer} />
			{/key}
		</div>
	{/if}

	{#if updates.length === 0}
		<div class="mt-6 flex flex-col items-center gap-2 border border-dashed border-[var(--arc-line)] px-6 py-10 text-center">
			<Icon icon="mdi:bullhorn-outline" class="text-3xl text-[var(--arc-line)]" />
			<p class="arc-note m-0">No updates posted yet.</p>
		</div>
	{:else}
		<ol
			class="relative m-0 mt-5 flex list-none flex-col gap-3 p-0 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[5px] before:w-[2px] before:bg-[var(--arc-line)] before:content-['']"
		>
			{#each visibleUpdates as update, position (update.id)}
				<li class="relative">
					<span
						class="absolute top-4 -left-6 h-3 w-3 {position === 0
							? 'bg-[var(--arc-accent)]'
							: 'bg-[var(--arc-line)]'}"
						aria-hidden="true"
					></span>
					<UpdateCard
						{update}
						mine={isMine(update)}
						onEdit={() => startEdit(update)}
						onDelete={() => remove(update)}
						onOpenImage={(index) => openImage(update, index)}
					/>
				</li>
			{/each}
		</ol>

		{#if updates.length > initiallyShown}
			<div class="mt-6 flex justify-center">
				<button type="button" class="arc-btn-ghost inline-flex cursor-pointer items-center gap-2" onclick={() => (showAll = !showAll)}>
					<Icon icon={showAll ? "mdi:chevron-up" : "mdi:chevron-down"} class="text-lg" />
					{showAll ? "SHOW FEWER" : `SHOW ALL ${updates.length} UPDATES`}
				</button>
			</div>
		{/if}
	{/if}
</section>

<Lightbox images={lightboxImages} bind:openIndex={lightboxIndex} />
