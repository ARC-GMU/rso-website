<script lang="ts">
	import { onMount } from "svelte";
	import { goto } from "$app/navigation";
	import AuthShell from "$lib/theme/AuthShell.svelte";
	import Skeleton from "$lib/theme/Skeleton.svelte";
	import RegisterForm from "$lib/components/RegisterForm.svelte";
	import { loadProfile } from "$lib/memberSession";

	let checking = $state(true);

	onMount(async () => {
		const profile = await loadProfile();
		if (profile) {
			await goto("/account");
			return;
		}
		checking = false;
	});
</script>

<AuthShell
	pageTitle="Create Account"
	heading="Create your account"
	subtitle="Use your GMU email. Your club ID is assigned automatically."
>
	{#if checking}
		<Skeleton variant="rows" count={3} />
	{:else}
		<RegisterForm />
	{/if}

	{#snippet footer()}
		Already a member? <a href="/account/signin" class="arc-link text-[14px]">SIGN IN</a>
	{/snippet}
</AuthShell>
