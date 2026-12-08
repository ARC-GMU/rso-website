<script lang="ts">
	import Icon from "@iconify/svelte";
	import AuthField from "$lib/theme/AuthField.svelte";
	import { changePassword } from "$lib/memberSession";

	let currentPassword = $state("");
	let newPassword = $state("");
	let confirmPassword = $state("");
	let saving = $state(false);
	let message = $state("");
	let errorMessage = $state("");

	async function submit(event: SubmitEvent) {
		event.preventDefault();
		message = "";
		errorMessage = "";

		if (newPassword !== confirmPassword) {
			errorMessage = "The new passwords do not match.";
			return;
		}

		saving = true;
		try {
			await changePassword(currentPassword, newPassword);
			message = "Password changed.";
			currentPassword = "";
			newPassword = "";
			confirmPassword = "";
		} catch (e: any) {
			errorMessage = e.message;
		} finally {
			saving = false;
		}
	}
</script>

<form class="flex flex-col" onsubmit={submit}>
	<div class="flex max-w-[440px] flex-col gap-4 p-4 sm:p-6">
		<AuthField label="CURRENT PASSWORD" icon="mdi:lock-outline" type="password" bind:value={currentPassword} autocomplete="current-password" />
		<AuthField
			label="NEW PASSWORD"
			icon="mdi:lock-plus-outline"
			type="password"
			bind:value={newPassword}
			autocomplete="new-password"
			minlength={8}
			hint="At least 8 characters."
		/>
		<AuthField
			label="CONFIRM NEW PASSWORD"
			icon="mdi:lock-check-outline"
			type="password"
			bind:value={confirmPassword}
			autocomplete="new-password"
			minlength={8}
		/>
	</div>

	<div class="flex flex-wrap items-center justify-end gap-3 border-t border-[var(--arc-line)] bg-[var(--arc-fill)] px-4 py-3 sm:px-6">
		{#if errorMessage}
			<span class="mr-auto inline-flex items-center gap-1 text-[13px] font-bold text-[var(--arc-warn)]">
				<Icon icon="mdi:alert-circle-outline" class="text-base" />
				{errorMessage}
			</span>
		{:else if message}
			<span class="mr-auto inline-flex items-center gap-1 text-[13px] font-bold text-[var(--arc-accent)]">
				<Icon icon="mdi:check-circle-outline" class="text-base" />
				{message}
			</span>
		{/if}
		<button class="arc-btn cursor-pointer px-5 py-2.5 disabled:opacity-60" type="submit" disabled={saving}>
			{saving ? "SAVING..." : "CHANGE PASSWORD"}
		</button>
	</div>
</form>
