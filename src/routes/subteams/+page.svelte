<script lang="ts">
	import Icon from "@iconify/svelte";
	import Page from "$lib/theme/Page.svelte";
	import Panel from "$lib/theme/Panel.svelte";
	import AvatarStack from "$lib/components/AvatarStack.svelte";
	import { defaultSubTeamIcon, subTeamHref, type SubTeam } from "$lib/subTeams";
	import type { PageData } from "./$types";

	let { data }: { data: PageData } = $props();

	let subTeams = $derived((data.subTeams ?? []) as SubTeam[]);

	function countLabel(count: number, noun: string) {
		return `${count} ${noun}${count === 1 ? "" : "s"}`;
	}
</script>

<Page
	title="Sub Teams"
	heading="Sub Teams"
	description="The groups inside the Autonomous Robotics Club and what each one builds."
	crumbs={[{ label: "Team", href: "/team" }, { label: "Sub Teams" }]}
>
	{#if subTeams.length === 0}
		<Panel>
			<p class="arc-note">No sub teams have been set up yet.</p>
		</Panel>
	{:else}
		<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{#each subTeams as team (team.id)}
				<a
					href={subTeamHref(team)}
					class="group flex min-w-0 flex-col gap-3 border-2 border-[var(--arc-line)] bg-[var(--arc-surface)] p-5 no-underline hover:border-[var(--arc-accent)]"
				>
					<div class="flex items-center gap-3">
						<span
							class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--arc-accent)] text-[var(--arc-on-accent)]"
						>
							<Icon icon={team.icon || defaultSubTeamIcon} class="text-xl" />
						</span>
						<span class="min-w-0 flex-1 truncate text-[16px] font-bold text-[var(--arc-ink)] group-hover:text-[var(--arc-accent)]">
							{team.name}
						</span>
						<Icon icon="mdi:chevron-right" class="shrink-0 text-lg text-[var(--arc-faint)] group-hover:text-[var(--arc-accent)]" />
					</div>

					{#if team.description}
						<p class="arc-note m-0 line-clamp-2 text-[14px] leading-[1.6]">{team.description}</p>
					{/if}

					<div class="mt-auto flex items-center justify-between gap-3 border-t border-[var(--arc-line-soft)] pt-3">
						<AvatarStack people={team.members} />
						<span class="shrink-0 text-[12px] font-bold text-[var(--arc-muted-2)]">
							{countLabel(team.members.length, "member")} / {countLabel(team.projects.length, "project")}
						</span>
					</div>
				</a>
			{/each}
		</div>
	{/if}
</Page>
