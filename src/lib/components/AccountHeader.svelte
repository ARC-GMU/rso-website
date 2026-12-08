<script lang="ts">
	import Icon from "@iconify/svelte";
	import UploadProgress from "$lib/components/UploadProgress.svelte";
	import { optimizedImage } from "$lib/image";
	import { formatDuration } from "$lib/duration";
	import { uploadPhoto, type MemberProfile } from "$lib/memberSession";

	let { profile, onSignOut }: { profile: MemberProfile; onSignOut: () => void } = $props();

	let photoInput: HTMLInputElement | undefined = $state();
	let uploading = $state(false);
	let uploadPercent = $state(0);
	let photoError = $state("");

	async function handlePhoto(event: Event) {
		const input = event.target as HTMLInputElement;
		const file = input.files?.[0];
		input.value = "";
		if (!file) return;

		photoError = "";
		uploading = true;
		uploadPercent = 0;
		try {
			await uploadPhoto(file, (percent) => (uploadPercent = percent));
		} catch (e: any) {
			photoError = e.message;
		} finally {
			uploading = false;
		}
	}
</script>

<section class="arc-panel flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-6">
	<div class="relative shrink-0 self-center sm:self-auto">
		{#if profile.photoUrl}
			<img
				src={optimizedImage(profile.photoUrl, 384)}
				alt={profile.name}
				class="h-24 w-24 rounded-2xl border border-[var(--arc-line)] object-cover"
			/>
		{:else}
			<div class="flex h-24 w-24 items-center justify-center rounded-2xl border border-[var(--arc-line)] bg-[var(--arc-fill)]">
				<Icon icon="mdi:account" class="text-4xl text-[var(--arc-faint)]" />
			</div>
		{/if}
		<button
			type="button"
			class="arc-icon-btn absolute -right-2 -bottom-2 h-9 w-9 rounded-full"
			aria-label="Change photo"
			title="Change photo"
			onclick={() => photoInput?.click()}
			disabled={uploading}
		>
			<Icon icon={uploading ? "mdi:loading" : "mdi:camera-outline"} class="text-base {uploading ? 'animate-spin' : ''}" />
		</button>
		<input bind:this={photoInput} type="file" accept="image/*" class="hidden" onchange={handlePhoto} />
	</div>

	<div class="min-w-0 flex-1 text-center sm:text-left">
		<h1 class="m-0 text-[24px] leading-tight font-bold text-[var(--arc-ink)]">{profile.name}</h1>
		<div class="mt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[13px] text-[var(--arc-muted)] sm:justify-start">
			<span class="font-bold tracking-[0.08em] text-[var(--arc-accent)]">{profile.clubId}</span>
			<span class="inline-flex items-center gap-1">
				<Icon icon="mdi:clock-outline" class="text-sm" />
				{formatDuration(profile.minutesLogged ?? 0)} logged
			</span>
		</div>
		{#if (profile.subTeams ?? []).length > 0}
			<div class="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
				{#each profile.subTeams as subTeam (subTeam.id)}
					<a
						href="/subteams/{subTeam.slug || subTeam.id}"
						class="arc-tag no-underline hover:border-[var(--arc-accent)] hover:text-[var(--arc-accent)]"
					>
						{subTeam.name.toUpperCase()}{subTeam.role ? ` / ${subTeam.role.toUpperCase()}` : ""}
					</a>
				{/each}
			</div>
		{/if}
		{#if uploading}
			<div class="mx-auto mt-3 w-full max-w-[320px] sm:mx-0">
				<UploadProgress percent={uploadPercent} label="UPLOADING PHOTO" />
			</div>
		{/if}
		{#if photoError}
			<div class="mt-2 text-[13px] font-bold text-[var(--arc-warn)]">{photoError}</div>
		{/if}
	</div>

	<div class="flex shrink-0 flex-wrap justify-center gap-2 sm:flex-col sm:items-stretch">
		<a class="arc-btn-small inline-flex items-center justify-center gap-2" href="/member/{profile.clubId}">
			<Icon icon="mdi:account-eye-outline" class="text-base" />
			PUBLIC PROFILE
		</a>
		<button type="button" class="arc-btn-small inline-flex cursor-pointer items-center justify-center gap-2" onclick={onSignOut}>
			<Icon icon="mdi:logout" class="text-base" />
			SIGN OUT
		</button>
	</div>
</section>
