<script lang="ts">
	import Icon from "@iconify/svelte";

	let {
		projects,
		members,
		subTeams
	}: { projects: number; members: number; subTeams: number } = $props();

	let stats = $derived(
		[
			{ value: String(projects), label: "PROJECTS", icon: "mdi:folder-outline", href: "/projects", accent: false },
			{ value: String(members), label: "MEMBERS", icon: "mdi:account-group-outline", href: "/team", accent: false },
			{ value: String(subTeams), label: "SUB TEAMS", icon: "mdi:account-multiple-outline", href: "/subteams", accent: false }
		].filter((stat) => stat.value !== "0")
	);

	const columns: Record<number, string> = { 1: "grid-cols-1", 2: "grid-cols-2", 3: "grid-cols-3" };
</script>

<div class="grid gap-[2px] border-2 border-[var(--arc-line)] bg-[var(--arc-line)] {columns[stats.length]}">
	{#each stats as stat (stat.label)}
		<a href={stat.href} class="group flex min-w-0 flex-col items-center gap-2 bg-[var(--arc-surface)] px-3 py-4 text-center no-underline hover:bg-[var(--arc-fill)] sm:flex-row sm:gap-3 sm:px-5 sm:text-left">
			<Icon icon={stat.icon} class="shrink-0 text-2xl {stat.accent ? 'text-[var(--arc-accent)]' : 'text-[var(--arc-faint)] group-hover:text-[var(--arc-accent)]'}" />
			<div class="min-w-0">
				<div class="text-[24px] leading-none font-bold {stat.accent ? 'text-[var(--arc-accent)]' : 'text-[var(--arc-ink)]'}">{stat.value}</div>
				<div class="arc-label mt-1 truncate text-[10px]">{stat.label}</div>
			</div>
		</a>
	{/each}
</div>
