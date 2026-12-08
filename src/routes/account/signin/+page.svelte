<script lang="ts">
	import { onMount } from "svelte";
	import { goto } from "$app/navigation";
	import AuthShell from "$lib/theme/AuthShell.svelte";
	import Skeleton from "$lib/theme/Skeleton.svelte";
	import SignInForm from "$lib/components/SignInForm.svelte";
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

<AuthShell pageTitle="Sign In" heading="Welcome back" subtitle="Sign in to your ARC member account.">
	{#if checking}
		<Skeleton variant="rows" count={2} />
	{:else}
		<SignInForm />
	{/if}

	{#snippet footer()}
		New to ARC? <a href="/account/register" class="arc-link text-[14px]">CREATE AN ACCOUNT</a>
	{/snippet}
</AuthShell>
