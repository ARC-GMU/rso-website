<script lang="ts">
	import Icon from "@iconify/svelte";
	import { page } from "$app/state";
	import Page from "$lib/theme/Page.svelte";
	import Panel from "$lib/theme/Panel.svelte";
	import SearchForm from "$lib/theme/SearchForm.svelte";

	const popularLinks = [
		{ label: "Projects", href: "/projects", icon: "mdi:folder-outline", text: "What our teams are building" },
		{ label: "Events", href: "/events", icon: "mdi:calendar-outline", text: "Meetings and upcoming events" },
		{ label: "Team", href: "/team", icon: "mdi:account-group-outline", text: "Officers and members" },
		{ label: "Activity", href: "/activity", icon: "mdi:text-box-outline", text: "Blog posts and project updates" },
		{ label: "FAQ", href: "/faq", icon: "mdi:help-circle-outline", text: "How to join and get involved" },
		{ label: "Media", href: "/media", icon: "mdi:image-multiple-outline", text: "Photos and videos" }
	];

	let notFound = $derived(page.status === 404);
	let attemptedPath = $derived(page.url.pathname.split("/").filter(Boolean).join(" ").replace(/[-_]/g, " "));
</script>

<Page
	title={notFound ? "Page Not Found" : `Error ${page.status}`}
	heading={notFound ? "404 / Page Not Found" : `Error ${page.status}`}
>
	<Panel>
		<p class="arc-body m-0">
			{#if notFound}
				We could not find that page. It may have moved, or the link may be out of date.
			{:else}
				{page.error?.message ?? "Something went wrong while loading this page."} Please try again.
			{/if}
		</p>
		<div class="mt-6">
			<SearchForm query={notFound ? attemptedPath : ""} />
		</div>
		<div class="mt-6 flex flex-wrap gap-3">
			<a href="/" class="arc-btn">RETURN HOME</a>
			<button type="button" class="arc-btn-ghost cursor-pointer" onclick={() => history.back()}>
				GO BACK
			</button>
		</div>
	</Panel>

	<Panel title="POPULAR PAGES">
		<div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
			{#each popularLinks as link (link.href)}
				<a
					href={link.href}
					class="flex items-center gap-3 border border-[var(--arc-line)] bg-[var(--arc-fill)] p-4 no-underline hover:border-[var(--arc-accent)]"
				>
					<Icon icon={link.icon} class="shrink-0 text-2xl text-[var(--arc-accent)]" />
					<div class="min-w-0">
						<div class="text-[15px] font-bold text-[var(--arc-ink)]">{link.label.toUpperCase()}</div>
						<div class="arc-note text-[13px]">{link.text}</div>
					</div>
				</a>
			{/each}
		</div>
	</Panel>
</Page>
