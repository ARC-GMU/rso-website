<script lang="ts">
	import { onMount } from "svelte";
	import Icon from "@iconify/svelte";
	import { goto } from "$app/navigation";
	import Header from "$lib/theme/Header.svelte";
	import Footer from "$lib/theme/Footer.svelte";
	import PageMeta from "$lib/theme/PageMeta.svelte";
	import Skeleton from "$lib/theme/Skeleton.svelte";
	import AccountHeader from "$lib/components/AccountHeader.svelte";
	import AccountProfileForm from "$lib/components/AccountProfileForm.svelte";
	import AccountPassword from "$lib/components/AccountPassword.svelte";
	import AccountProjects from "$lib/components/AccountProjects.svelte";
	import AccountMedia from "$lib/components/AccountMedia.svelte";
	import AccountMeetings from "$lib/components/AccountMeetings.svelte";
	import { member, loadProfile, logout } from "$lib/memberSession";

	const TABS = [
		{ id: "profile", label: "PROFILE", icon: "mdi:account-outline" },
		{ id: "projects", label: "PROJECTS", icon: "mdi:folder-outline" },
		{ id: "media", label: "MEDIA", icon: "mdi:image-multiple-outline" },
		{ id: "meetings", label: "MEETINGS", icon: "mdi:calendar-check-outline" },
		{ id: "password", label: "PASSWORD", icon: "mdi:lock-outline" }
	] as const;

	type TabId = (typeof TABS)[number]["id"];

	let activeTab: TabId = $state("profile");
	let loading = $state(true);

	onMount(async () => {
		const profile = await loadProfile();
		if (!profile) {
			await goto("/account/signin");
			return;
		}
		loading = false;
	});

	async function handleSignOut() {
		logout();
		await goto("/account/signin");
	}
</script>

<PageMeta title="My Account" noindex />

<div class="arc-page">
	<Header />

	<main class="arc-shell flex flex-col gap-5 py-8 sm:py-12">
		{#if loading || !$member}
			<div class="arc-panel p-5">
				<Skeleton variant="rows" count={3} />
			</div>
		{:else}
			<AccountHeader profile={$member} onSignOut={handleSignOut} />

			<div class="arc-panel">
				<nav class="flex overflow-x-auto border-b border-[var(--arc-line)]" aria-label="Account sections">
					{#each TABS as tab (tab.id)}
						<button
							type="button"
							aria-current={activeTab === tab.id ? "page" : undefined}
							class="flex shrink-0 cursor-pointer items-center gap-2 border-0 border-b-2 bg-transparent px-4 py-3.5 text-[12px] font-bold tracking-[0.08em] whitespace-nowrap sm:px-5 {activeTab ===
							tab.id
								? 'border-[var(--arc-accent)] text-[var(--arc-accent)]'
								: 'border-transparent text-[var(--arc-muted)] hover:text-[var(--arc-ink)]'}"
							onclick={() => (activeTab = tab.id)}
						>
							<Icon icon={tab.icon} class="text-base" />
							{tab.label}
						</button>
					{/each}
				</nav>

				{#if activeTab === "profile"}
					<AccountProfileForm profile={$member} />
				{:else if activeTab === "projects"}
					<AccountProjects />
				{:else if activeTab === "media"}
					<AccountMedia />
				{:else if activeTab === "meetings"}
					<AccountMeetings />
				{:else}
					<AccountPassword />
				{/if}
			</div>
		{/if}
	</main>

	<Footer />
</div>
