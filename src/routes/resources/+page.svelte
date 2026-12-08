<script lang="ts">
	import { page } from "$app/state";
	import Page from "$lib/theme/Page.svelte";
	import Panel from "$lib/theme/Panel.svelte";
	import ResourceTree from "$lib/components/ResourceTree.svelte";
	import { folderTrail, type ResourceFolder } from "$lib/resourceTree";
	import type { PageData } from "./$types";

	let { data }: { data: PageData } = $props();

	let root = $derived(data.root as ResourceFolder);

	const requestedFolder = page.url.searchParams.get("folder");
	let initiallyOpen = $derived(
		requestedFolder ? folderTrail(root, requestedFolder) : root.folders.map((folder) => folder.slug)
	);
</script>

<Page title="Resources" description="Guides, forms, tools and files shared by the Autonomous Robotics Club.">
	{#if root.total === 0}
		<Panel>
			<p class="arc-note">No resources available yet.</p>
		</Panel>
	{:else}
		<Panel flush>
			<ResourceTree {root} {initiallyOpen} />
		</Panel>
	{/if}
</Page>
