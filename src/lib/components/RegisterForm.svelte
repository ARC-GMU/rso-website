<script lang="ts">
	import Icon from "@iconify/svelte";
	import { goto } from "$app/navigation";
	import AuthField from "$lib/theme/AuthField.svelte";
	import { register } from "$lib/memberSession";

	let name = $state("");
	let email = $state("");
	let password = $state("");
	let errorMessage = $state("");
	let submitting = $state(false);

	async function submit(event: SubmitEvent) {
		event.preventDefault();
		errorMessage = "";
		submitting = true;

		try {
			await register(name, email, password);
			await goto("/account");
		} catch (e: any) {
			errorMessage = e.message;
		} finally {
			submitting = false;
		}
	}
</script>

<form class="flex flex-col gap-4" onsubmit={submit}>
	{#if errorMessage}
		<div class="flex items-start gap-2 border border-[var(--arc-warn)] px-3 py-2.5 text-[13px] font-bold text-[var(--arc-warn)]">
			<Icon icon="mdi:alert-circle-outline" class="mt-0.5 shrink-0 text-base" />
			{errorMessage}
		</div>
	{/if}

	<AuthField label="FULL NAME" icon="mdi:account-outline" bind:value={name} autocomplete="name" />

	<AuthField
		label="GMU EMAIL"
		icon="mdi:email-outline"
		type="email"
		bind:value={email}
		autocomplete="email"
		placeholder="name@gmu.edu"
	/>

	<AuthField
		label="PASSWORD"
		icon="mdi:lock-outline"
		type="password"
		bind:value={password}
		autocomplete="new-password"
		minlength={8}
		hint="At least 8 characters."
	/>

	<button
		class="arc-btn mt-2 flex w-full cursor-pointer items-center justify-center gap-2 disabled:opacity-60"
		type="submit"
		disabled={submitting}
	>
		{#if submitting}
			<Icon icon="mdi:loading" class="animate-spin text-lg" />
			CREATING ACCOUNT
		{:else}
			CREATE ACCOUNT
			<Icon icon="mdi:arrow-right" class="text-lg" />
		{/if}
	</button>
</form>
