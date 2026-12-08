<script lang="ts">
	import { untrack } from "svelte";
	import Icon from "@iconify/svelte";
	import SocialLinksEditor from "$lib/components/SocialLinksEditor.svelte";
	import { saveProfile, type MemberProfile } from "$lib/memberSession";
	import type { SocialLink } from "$lib/socialLink";

	let { profile }: { profile: MemberProfile } = $props();

	const YEARS = ["Freshman", "Sophomore", "Junior", "Senior", "Graduate", "Alumni"];
	const bioLimit = 2000;
	const savedNoticeMs = 2500;

	const initial = untrack(() => profile);

	let name = $state(initial.name);
	let email = $state(initial.email);
	let major = $state(initial.major ?? "");
	let year = $state(initial.year ?? "");
	let bio = $state(initial.bio ?? "");
	let links = $state<SocialLink[]>((initial.links ?? []).map((link) => ({ ...link })));
	let saving = $state(false);
	let saved = $state(false);
	let errorMessage = $state("");

	async function submit(event: SubmitEvent) {
		event.preventDefault();
		errorMessage = "";
		saving = true;
		try {
			await saveProfile({ name, email, major, year, bio, links });
			saved = true;
			setTimeout(() => (saved = false), savedNoticeMs);
		} catch (e: any) {
			errorMessage = e.message;
		} finally {
			saving = false;
		}
	}
</script>

<form class="flex flex-col" onsubmit={submit}>
	<div class="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:p-6">
		<label class="flex flex-col gap-1.5">
			<span class="arc-label text-[11px]">NAME</span>
			<input class="arc-input" type="text" bind:value={name} autocomplete="name" required />
		</label>
		<label class="flex flex-col gap-1.5">
			<span class="arc-label text-[11px]">GMU EMAIL</span>
			<input class="arc-input" type="email" bind:value={email} autocomplete="email" required />
		</label>
		<label class="flex flex-col gap-1.5">
			<span class="arc-label text-[11px]">MAJOR</span>
			<input class="arc-input" type="text" bind:value={major} placeholder="Computer Science" />
		</label>
		<label class="flex flex-col gap-1.5">
			<span class="arc-label text-[11px]">YEAR</span>
			<select class="arc-input" bind:value={year}>
				<option value="">Not set</option>
				{#each YEARS as option}
					<option value={option}>{option}</option>
				{/each}
			</select>
		</label>
		<label class="flex flex-col gap-1.5 sm:col-span-2">
			<span class="flex items-baseline justify-between gap-2">
				<span class="arc-label text-[11px]">BIO</span>
				<span class="text-[11px] text-[var(--arc-muted-2)]">{bio.length}/{bioLimit}</span>
			</span>
			<textarea
				class="arc-input min-h-[120px] resize-y leading-[1.6]"
				bind:value={bio}
				maxlength={bioLimit}
				placeholder="What you work on at ARC, what you study, what you want to build."
			></textarea>
		</label>
		<div class="flex flex-col gap-1.5 sm:col-span-2">
			<span class="arc-label text-[11px]">LINKS</span>
			<SocialLinksEditor bind:links />
		</div>
	</div>

	<div class="flex flex-wrap items-center justify-end gap-3 border-t border-[var(--arc-line)] bg-[var(--arc-fill)] px-4 py-3 sm:px-6">
		{#if errorMessage}
			<span class="mr-auto inline-flex items-center gap-1 text-[13px] font-bold text-[var(--arc-warn)]">
				<Icon icon="mdi:alert-circle-outline" class="text-base" />
				{errorMessage}
			</span>
		{:else if saved}
			<span class="mr-auto inline-flex items-center gap-1 text-[13px] font-bold text-[var(--arc-accent)]">
				<Icon icon="mdi:check-circle-outline" class="text-base" />
				Saved
			</span>
		{/if}
		<button class="arc-btn cursor-pointer px-5 py-2.5 disabled:opacity-60" type="submit" disabled={saving}>
			{saving ? "SAVING..." : "SAVE CHANGES"}
		</button>
	</div>
</form>
