<script lang="ts">
	import { untrack } from "svelte";
	import Icon from "@iconify/svelte";
	import RichEditor from "$lib/components/RichEditor.svelte";
	import UploadProgress from "$lib/components/UploadProgress.svelte";
	import {
		editProjectUpdate,
		member,
		postProjectUpdate,
		uploadUpdateImage,
		type ProjectUpdate
	} from "$lib/memberSession";

	let {
		projectId,
		projectSubTeamIds = [],
		editing = null,
		onDone,
		onCancel
	}: {
		projectId: string;
		projectSubTeamIds?: string[];
		editing?: ProjectUpdate | null;
		onDone: () => void;
		onCancel: () => void;
	} = $props();

	const initial = untrack(() => editing);

	let title = $state(initial?.title ?? "");
	let body = $state(initial?.body ?? "");
	let images = $state<string[]>([...(initial?.images ?? [])]);
	let postAsSubTeamId = $state(initial?.authorSubTeamId ?? "");
	let saving = $state(false);
	let uploading = $state(false);
	let uploadPercent = $state(0);
	let errorMessage = $state("");
	let fileInput: HTMLInputElement | undefined = $state();

	let postingTeams = $derived(($member?.subTeams ?? []).filter((team) => projectSubTeamIds.includes(team.id)));

	async function handleImage(event: Event) {
		const input = event.target as HTMLInputElement;
		const file = input.files?.[0];
		input.value = "";
		if (!file) return;

		errorMessage = "";
		uploading = true;
		uploadPercent = 0;
		try {
			images = [...images, await uploadUpdateImage(file, (percent) => (uploadPercent = percent))];
		} catch (e: any) {
			errorMessage = e.message;
		} finally {
			uploading = false;
		}
	}

	async function submit(event: SubmitEvent) {
		event.preventDefault();
		errorMessage = "";

		if (!title.trim()) {
			errorMessage = "Give the update a title.";
			return;
		}

		saving = true;
		const content = { title: title.trim(), body, images, authorSubTeamId: postAsSubTeamId };
		try {
			if (initial) await editProjectUpdate(initial.id, content);
			else await postProjectUpdate({ projectId, ...content });
			onDone();
		} catch (e: any) {
			errorMessage = e.message;
		} finally {
			saving = false;
		}
	}

	const inputClass =
		"w-full border border-[var(--arc-line)] bg-[var(--arc-surface)] px-4 py-3 text-[15px] font-medium text-[var(--arc-ink)] outline-none focus:border-[var(--arc-accent)] focus:ring-0";
</script>

<form class="flex flex-col gap-4 border border-[var(--arc-accent)] bg-[var(--arc-fill)] p-4 sm:p-5" onsubmit={submit}>
	<div class="flex items-center justify-between gap-3">
		<span class="arc-label text-[var(--arc-accent)]">{initial ? "EDIT UPDATE" : "NEW UPDATE"}</span>
		<button type="button" class="arc-icon-btn h-8 w-8" aria-label="Cancel" onclick={onCancel}>
			<Icon icon="mdi:close" class="text-base" />
		</button>
	</div>

	{#if errorMessage}
		<div class="border border-[var(--arc-warn)] px-3 py-2 text-[13px] font-bold text-[var(--arc-warn)]">{errorMessage}</div>
	{/if}

	<div class="grid grid-cols-1 gap-4 {postingTeams.length > 0 ? 'sm:grid-cols-[minmax(0,1fr)_220px]' : ''}">
		<input class={inputClass} type="text" bind:value={title} maxlength="120" placeholder="Title" aria-label="Title" required />
		{#if postingTeams.length > 0}
			<select class={inputClass} bind:value={postAsSubTeamId} aria-label="Post as">
				<option value="">As {$member?.name ?? "myself"}</option>
				{#each postingTeams as team (team.id)}
					<option value={team.id}>As {team.name}</option>
				{/each}
			</select>
		{/if}
	</div>

	<RichEditor bind:content={body} placeholder="What did the team get done?" />

	<div class="flex flex-wrap items-center gap-2">
		{#each images as image (image)}
			<div class="group relative h-16 w-16 overflow-hidden border border-[var(--arc-line)]">
				<img src={image} alt="" class="h-full w-full object-cover" />
				<button
					type="button"
					class="absolute inset-0 flex cursor-pointer items-center justify-center border-none bg-black/60 text-white opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100"
					aria-label="Remove image"
					onclick={() => (images = images.filter((current) => current !== image))}
				>
					<Icon icon="mdi:close" class="text-lg" />
				</button>
			</div>
		{/each}
		<button
			type="button"
			class="flex h-16 w-16 cursor-pointer flex-col items-center justify-center gap-1 border border-dashed border-[var(--arc-line)] bg-[var(--arc-surface)] text-[10px] font-bold text-[var(--arc-muted)] hover:border-[var(--arc-accent)] hover:text-[var(--arc-accent)]"
			onclick={() => fileInput?.click()}
			disabled={uploading}
			aria-label="Add image"
		>
			<Icon icon="mdi:image-plus" class="text-xl" />
			{uploading ? `${uploadPercent}%` : "IMAGE"}
		</button>
		{#if uploading}
			<UploadProgress percent={uploadPercent} />
		{/if}
		<input bind:this={fileInput} type="file" accept="image/*" class="hidden" onchange={handleImage} />
	</div>

	<div class="flex flex-wrap justify-end gap-3">
		<button type="button" class="arc-btn-ghost cursor-pointer" onclick={onCancel}>CANCEL</button>
		<button class="arc-btn cursor-pointer disabled:opacity-60" type="submit" disabled={saving}>
			{saving ? "SAVING..." : initial ? "SAVE CHANGES" : "POST UPDATE"}
		</button>
	</div>
</form>
