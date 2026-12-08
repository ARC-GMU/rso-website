<script lang="ts">
	import Skeleton from "$lib/theme/Skeleton.svelte";
	import { onMount } from "svelte";
	import Icon from "@iconify/svelte";
	import ProjectRow from "$lib/components/ProjectRow.svelte";
	import { fetchMyProjects, type MemberProject } from "$lib/memberSession";

	let projects = $state<MemberProject[]>([]);
	let loading = $state(true);
	let errorMessage = $state("");

	onMount(async () => {
		try {
			projects = await fetchMyProjects();
		} catch (e: any) {
			errorMessage = e.message;
		} finally {
			loading = false;
		}
	});

	const active = $derived(projects.filter((project) => project.status !== "completed"));
	const completed = $derived(projects.filter((project) => project.status === "completed"));
</script>

{#if loading}
	<Skeleton variant="rows" count={3} />
{:else if errorMessage}
	<div class="p-4 text-[14px] font-bold text-[var(--arc-warn)] sm:p-6">{errorMessage}</div>
{:else if projects.length === 0}
	<div class="flex flex-col items-center gap-3 px-6 py-10 text-center">
		<Icon icon="mdi:folder-outline" class="text-4xl text-[var(--arc-line)]" />
		<p class="arc-note m-0 max-w-[420px] text-[14px]">
			You are not on a project team yet. Ask a project lead to add you.
		</p>
		<a class="arc-link inline-flex items-center gap-1" href="/projects">
			BROWSE PROJECTS
			<Icon icon="mdi:chevron-right" class="text-base" />
		</a>
	</div>
{:else}
	<div class="grid grid-cols-1 gap-2 p-4 sm:p-6 lg:grid-cols-2">
		{#each [...active, ...completed] as project (project.id)}
			<ProjectRow
				name={project.name}
				href={project.slug && !project.private ? `/projects/${project.slug}` : ""}
				subtitle={project.role || "Team member"}
				completed={project.status === "completed"}
				hidden={project.private}
			/>
		{/each}
	</div>
{/if}
