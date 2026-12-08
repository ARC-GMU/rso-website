<script lang="ts">
	import { onMount } from "svelte";
	import Icon from "@iconify/svelte";
	import { apiRoot } from "$lib/theme/content";
	import { optimizedImage } from "$lib/image";
	import { parseProjectMember } from "$lib/projectMember";

	type ProjectSubTeam = { id: string; name: string; slug?: string; members?: unknown[] };
	type RosterMatch = { photoUrl?: string; href?: string };

	let { teamMembers = [], subTeams = [] }: { teamMembers?: unknown[]; subTeams?: ProjectSubTeam[] } =
		$props();

	let rosterMembers = $state(new Map<string, RosterMatch>());
	let openGroups = $state(new Set<string>());

	function toggleGroup(key: string) {
		const next = new Set(openGroups);
		if (next.has(key)) next.delete(key);
		else next.add(key);
		openGroups = next;
	}

	let groups = $derived(
		[
			{ key: "core", name: "", href: "", members: teamMembers },
			...subTeams.map((team) => ({
				key: team.id,
				name: team.name,
				href: `/subteams/${team.slug || team.id}`,
				members: team.members ?? []
			}))
		].filter((group) => group.members.length > 0)
	);

	function rosterMatch(name: string): RosterMatch {
		return rosterMembers.get(name.trim().toLowerCase()) ?? {};
	}

	onMount(async () => {
		try {
			const res = await fetch(`${apiRoot}/roster`, { cache: "no-store" });
			if (!res.ok) return;
			const matches = new Map<string, RosterMatch>();
			for (const team of (await res.json()) ?? []) {
				for (const person of team.members ?? []) {
					const key = person.slug || person.id;
					matches.set(person.name.trim().toLowerCase(), {
						photoUrl: person.photoUrl || undefined,
						href: key ? `/team/${key}` : undefined
					});
				}
			}
			rosterMembers = matches;
		} catch (error) {
			console.error("Error fetching roster:", error);
		}
	});
</script>

<div class="flex flex-col gap-4">
	{#each groups as group (group.key)}
		{@const open = !group.name || openGroups.has(group.key)}
		<div>
			{#if group.name}
				<div class="flex items-center gap-2 border-b border-[var(--arc-line-soft)] pb-2">
					<button
						type="button"
						aria-expanded={open}
						class="arc-label flex min-w-0 flex-1 cursor-pointer items-center gap-2 border-none bg-transparent p-0 text-left text-[11px] hover:text-[var(--arc-accent)]"
						onclick={() => toggleGroup(group.key)}
					>
						<Icon
							icon="mdi:chevron-right"
							class="shrink-0 text-base transition-transform {open ? 'rotate-90' : ''}"
						/>
						<span class="min-w-0 truncate">{group.name.toUpperCase()}</span>
						<span class="ml-auto shrink-0 text-[var(--arc-muted-2)]">{group.members.length}</span>
					</button>
					<a
						href={group.href}
						class="shrink-0 text-[var(--arc-faint)] hover:text-[var(--arc-accent)]"
						aria-label="View {group.name} sub team"
						title="View sub team"
					>
						<Icon icon="mdi:open-in-new" class="text-sm" />
					</a>
				</div>
			{/if}
			{#if open}
			<ul class="m-0 flex list-none flex-col gap-3 p-0 {group.name ? 'mt-3' : ''}">
				{#each group.members as entry, index (index)}
					{@const person = parseProjectMember(entry)}
					{@const match = rosterMatch(person.name)}
					{@const photoUrl = person.photoUrl || match.photoUrl}
					{@const href = person.clubId ? `/member/${person.clubId}` : match.href}
					<li>
						<svelte:element
							this={href ? "a" : "div"}
							{href}
							class="group flex items-center gap-3 no-underline"
						>
							{#if photoUrl}
								<img
									src={optimizedImage(photoUrl, 256)}
									alt={person.name}
									class="h-9 w-9 shrink-0 rounded-full border border-[var(--arc-line)] object-cover"
									loading="lazy"
									decoding="async"
								/>
							{:else}
								<span
									class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--arc-line)] bg-[var(--arc-fill)]"
								>
									<Icon icon="mdi:account" class="text-base text-[var(--arc-faint)]" />
								</span>
							{/if}
							<span class="min-w-0">
								<span
									class="block truncate text-[14px] font-bold text-[var(--arc-ink)] {href
										? 'group-hover:text-[var(--arc-accent)]'
										: ''}"
								>
									{person.name}
								</span>
								{#if person.role}
									<span class="block truncate text-[12px] text-[var(--arc-muted)]">{person.role}</span>
								{/if}
							</span>
						</svelte:element>
					</li>
				{/each}
			</ul>
			{/if}
		</div>
	{/each}
</div>
