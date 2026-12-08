<script lang="ts">
	import Icon from "@iconify/svelte";
	import { goto } from "$app/navigation";
	import AuthField from "$lib/theme/AuthField.svelte";
	import { login } from "$lib/memberSession";

	let identifier = $state("");
	let password = $state("");
	let errorMessage = $state("");
	let submitting = $state(false);

	async function submit(event: SubmitEvent) {
		event.preventDefault();
		errorMessage = "";
		submitting = true;

		try {
			await login(identifier, password);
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

	<AuthField
		label="CLUB ID OR GMU EMAIL"
		icon="mdi:account-outline"
		bind:value={identifier}
		autocomplete="username"
		placeholder="ARC-XXXX or name@gmu.edu"
	/>

	<AuthField
		label="PASSWORD"
		icon="mdi:lock-outline"
		type="password"
		bind:value={password}
		autocomplete="current-password"
		hint="Forgot it? Ask an officer to reset your password."
	/>

	<button
		class="arc-btn mt-2 flex w-full cursor-pointer items-center justify-center gap-2 disabled:opacity-60"
		type="submit"
		disabled={submitting}
	>
		{#if submitting}
			<Icon icon="mdi:loading" class="animate-spin text-lg" />
			SIGNING IN
		{:else}
			SIGN IN
			<Icon icon="mdi:arrow-right" class="text-lg" />
		{/if}
	</button>
</form>
