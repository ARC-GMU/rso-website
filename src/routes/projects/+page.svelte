<script lang="ts">
	import { onMount } from "svelte";
	import Page from "$lib/theme/Page.svelte";
	import Panel from "$lib/theme/Panel.svelte";
	import Skeleton from "$lib/theme/Skeleton.svelte";
	import FilterBar from "$lib/theme/FilterBar.svelte";
	import FilterSegment from "$lib/theme/FilterSegment.svelte";
	import FilterSelect from "$lib/theme/FilterSelect.svelte";
	import type { FilterOption } from "$lib/theme/filters";
	import ProjectCard from "$lib/components/ProjectCard.svelte";
	import { apiRoot, type Project } from "$lib/theme/content";

	const anyValue = "all";

	let projects = $state<Project[]>([]);
	let loading = $state(true);
	let statusFilter = $state(anyValue);
	let teamFilter = $state(anyValue);
	let typeFilter = $state(anyValue);
	let yearFilter = $state(anyValue);
	let sortOrder = $state("featured");
	let onlyRecruiting = $state(false);

	const statusOptions: FilterOption[] = [
		{ value: anyValue, label: "All" },
		{ value: "active", label: "Current" },
		{ value: "completed", label: "Past" }
	];

	const typeOptions: FilterOption[] = [
		{ value: anyValue, label: "All" },
		{ value: "competition", label: "Competition" },
		{ value: "club", label: "Club" }
	];

	const sortOptions: FilterOption[] = [
		{ value: "featured", label: "Featured" },
		{ value: "newest", label: "Newest first" },
		{ value: "oldest", label: "Oldest first" },
		{ value: "name", label: "Name (A to Z)" }
	];

	function projectYear(project: Project): string {
		if (!project.createdAt) return "";
		const year = new Date(project.createdAt).getFullYear();
		return year > 2000 ? String(year) : "";
	}

	function createdTime(project: Project): number {
		return project.createdAt ? new Date(project.createdAt).getTime() : 0;
	}

	let teamOptions = $derived.by<FilterOption[]>(() => {
		const teams = new Map<string, string>();
		for (const project of projects) {
			for (const team of project.subTeams ?? []) teams.set(team.id, team.name);
		}
		const options = [...teams].map(([value, label]) => ({ value, label }));
		options.sort((a, b) => a.label.localeCompare(b.label));
		return [{ value: anyValue, label: "All Teams" }, ...options];
	});

	let yearOptions = $derived.by<FilterOption[]>(() => {
		const years = [...new Set(projects.map(projectYear).filter(Boolean))];
		years.sort((a, b) => Number(b) - Number(a));
		return [{ value: anyValue, label: "All Years" }, ...years.map((year) => ({ value: year, label: year }))];
	});

	let filtersActive = $derived(
		statusFilter !== anyValue ||
			teamFilter !== anyValue ||
			yearFilter !== anyValue ||
			typeFilter !== anyValue ||
			onlyRecruiting
	);

	let visibleProjects = $derived.by(() => {
		const filtered = projects.filter((project) => {
			const status = project.status === "completed" ? "completed" : "active";
			if (statusFilter !== anyValue && status !== statusFilter) return false;
			if (yearFilter !== anyValue && projectYear(project) !== yearFilter) return false;
			if (typeFilter === "competition" && !project.competition) return false;
			if (typeFilter === "club" && project.competition) return false;
			if (onlyRecruiting && !(project.lookingForMembers && status === "active")) return false;
			if (teamFilter !== anyValue && !(project.subTeams ?? []).some((team) => team.id === teamFilter)) {
				return false;
			}
			return true;
		});

		if (sortOrder === "newest") filtered.sort((a, b) => createdTime(b) - createdTime(a));
		if (sortOrder === "oldest") filtered.sort((a, b) => createdTime(a) - createdTime(b));
		if (sortOrder === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));
		return filtered;
	});

	let hasCompetitions = $derived(projects.some((project) => project.competition));

	let recruitingCount = $derived(
		projects.filter((project) => project.lookingForMembers && project.status !== "completed").length
	);

	function resetFilters() {
		statusFilter = anyValue;
		teamFilter = anyValue;
		yearFilter = anyValue;
		typeFilter = anyValue;
		onlyRecruiting = false;
	}

	onMount(async () => {
		try {
			const res = await fetch(`${apiRoot}/public/club/projects`, { cache: "no-store" });
			if (res.ok) {
				projects = await res.json();
			}
		} catch (e) {
			console.error("Error fetching projects:", e);
		} finally {
			loading = false;
		}
	});
</script>

<Page title="Projects" description="Autonomous robotics projects built by members of the Autonomous Robotics Club.">
	{#if loading}
		<Panel>
			<Skeleton variant="cards" count={6} />
		</Panel>
	{:else if projects.length === 0}
		<Panel>
			<p class="arc-note">No projects available.</p>
		</Panel>
	{:else}
		<FilterBar
			resultLabel="SHOWING {visibleProjects.length} OF {projects.length} PROJECTS"
			canClear={filtersActive}
			onClear={resetFilters}
		>
			<FilterSegment label="STATUS" options={statusOptions} bind:selected={statusFilter} />
			{#if hasCompetitions}
				<FilterSegment label="TYPE" options={typeOptions} bind:selected={typeFilter} />
			{/if}
			{#if teamOptions.length > 1}
				<FilterSelect label="TEAM" options={teamOptions} bind:selected={teamFilter} />
			{/if}
			{#if yearOptions.length > 2}
				<FilterSelect label="YEAR" options={yearOptions} bind:selected={yearFilter} />
			{/if}
			<FilterSelect label="SORT BY" options={sortOptions} bind:selected={sortOrder} />
			{#if recruitingCount > 0}
				<label
					class="flex w-full cursor-pointer items-center gap-2 border border-[var(--arc-line)] bg-[var(--arc-fill)] px-3 py-2.5 text-[12px] font-bold tracking-[0.08em] text-[var(--arc-ink-2)] sm:w-auto"
				>
					<input type="checkbox" bind:checked={onlyRecruiting} class="accent-[var(--arc-accent)]" />
					ONLY PROJECTS LOOKING FOR MEMBERS ({recruitingCount})
				</label>
			{/if}
		</FilterBar>

		<Panel title="PROJECTS">
			{#if visibleProjects.length === 0}
				<div class="flex flex-col items-start gap-4">
					<p class="arc-note">No projects match these filters.</p>
					<button type="button" class="arc-btn-small cursor-pointer" onclick={resetFilters}>
						CLEAR FILTERS
					</button>
				</div>
			{:else}
				<div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
					{#each visibleProjects as project (project.id)}
						<ProjectCard {project} />
					{/each}
				</div>
			{/if}
		</Panel>
	{/if}
</Page>
