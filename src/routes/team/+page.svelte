<script lang="ts">
	import { optimizedImage } from "$lib/image";
	import { onMount } from "svelte";
	import Icon from "@iconify/svelte";
	import Page from "$lib/theme/Page.svelte";
	import Panel from "$lib/theme/Panel.svelte";
	import Skeleton from "$lib/theme/Skeleton.svelte";
	import { apiRoot, discordUrl, mason360Url } from "$lib/theme/content";
	import { loadSubTeams, subTeamHref, type SubTeam } from "$lib/subTeams";

	type MemberSubTeam = { name: string; href: string };

	type TeamLink = { type: string; url: string; icon?: string; label?: string };
	type TeamMember = {
		id?: string;
		name: string;
		slug?: string;
		role: string;
		contact?: string;
		photoUrl?: string;
		links?: TeamLink[];
	};
	type Team = { name: string; members: TeamMember[] };

	function memberHref(member: TeamMember): string | undefined {
		const key = member.slug || member.id;
		return key ? `/team/${key}` : undefined;
	}

	let teams = $state<Team[]>([]);
	let subTeamsByName = $state(new Map<string, MemberSubTeam[]>());
	let loading = $state(true);

	function indexSubTeams(subTeams: SubTeam[]): Map<string, MemberSubTeam[]> {
		const index = new Map<string, MemberSubTeam[]>();
		for (const subTeam of subTeams) {
			for (const person of subTeam.members) {
				const key = person.name.trim().toLowerCase();
				if (!key) continue;
				const list = index.get(key) ?? [];
				list.push({ name: subTeam.name, href: subTeamHref(subTeam) });
				index.set(key, list);
			}
		}
		return index;
	}

	function memberSubTeams(member: TeamMember): MemberSubTeam[] {
		return subTeamsByName.get(member.name.trim().toLowerCase()) ?? [];
	}

	const linkIcons: Record<string, string> = {
		linkedin: "mdi:linkedin",
		github: "mdi:github",
		instagram: "mdi:instagram"
	};

	function linkIcon(link: TeamLink) {
		if (link.type === "custom") return link.icon || "mdi:link-variant";
		return linkIcons[link.type] || "mdi:link-variant";
	}

	function linkLabel(link: TeamLink) {
		if (link.type === "custom") return link.label || "Link";
		return link.type.charAt(0).toUpperCase() + link.type.slice(1);
	}

	onMount(async () => {
		try {
			const [res, subTeams] = await Promise.all([
				fetch(`${apiRoot}/roster`, { cache: "no-store" }),
				loadSubTeams(fetch)
			]);
			if (res.ok) {
				teams = await res.json();
			}
			subTeamsByName = indexSubTeams(subTeams);
		} catch (e) {
			console.error("Error fetching roster:", e);
		} finally {
			loading = false;
		}
	});
</script>

<Page title="Team" heading="Team Roster" description="Meet the officers and members of the Autonomous Robotics Club.">
	{#if loading}
		<Panel>
			<Skeleton variant="cards" count={6} />
		</Panel>
	{:else if teams.length === 0}
		<Panel>
			<p class="arc-note">Unable to load team roster at this time.</p>
		</Panel>
	{:else}
		{#each teams as team}
			<Panel title={team.name.toUpperCase()}>
				<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{#each team.members as member}
						<div
							class="flex w-full min-w-0 flex-col items-center gap-3 border border-[var(--arc-line)] bg-[var(--arc-fill)] p-5 text-center sm:p-6"
						>
							<svelte:element
								this={memberHref(member) ? "a" : "div"}
								href={memberHref(member)}
								class="flex flex-col items-center gap-3 no-underline {memberHref(member) ? 'cursor-pointer hover:opacity-80 transition-opacity' : ''}"
							>
								{#if member.photoUrl}
									<img
										src={optimizedImage(member.photoUrl, 384)}
										alt={member.name}
										class="h-36 w-36 rounded-2xl border border-[var(--arc-line)] object-cover sm:h-40 sm:w-40"
										loading="lazy"
										decoding="async"
									/>
								{:else}
									<div
										class="flex h-36 w-36 items-center justify-center rounded-2xl border border-[var(--arc-line)] bg-[var(--arc-surface)] sm:h-40 sm:w-40"
									>
										<Icon icon="mdi:account-circle" class="h-20 w-20 text-[var(--arc-line)]" />
									</div>
								{/if}
								<div>
									<div class="arc-h3 text-xl text-[var(--arc-ink)]">{member.name}</div>
									{#if member.role}
										<div class="arc-label mt-1 text-sm">{member.role}</div>
									{/if}
								</div>
							</svelte:element>
							{#if memberSubTeams(member).length > 0}
								<div class="flex flex-wrap justify-center gap-1.5">
									{#each memberSubTeams(member) as subTeam (subTeam.href)}
										<a
											href={subTeam.href}
											class="arc-tag no-underline hover:border-[var(--arc-accent)] hover:text-[var(--arc-accent)]"
										>
											{subTeam.name.toUpperCase()}
										</a>
									{/each}
								</div>
							{/if}
							{#if member.contact || (member.links && member.links.length > 0)}
								<div class="flex flex-wrap items-center justify-center gap-1">
									{#if member.contact}
										<a
											href="mailto:{member.contact}"
											aria-label="Email {member.name}"
											title={member.contact}
											class="flex h-10 w-10 items-center justify-center text-[var(--arc-muted)] hover:text-[var(--arc-accent)]"
										>
											<Icon icon="mdi:email-outline" class="text-2xl" />
										</a>
									{/if}
									{#each member.links ?? [] as link}
										{#if link.url}
											<a
												href={link.url}
												target="_blank"
												rel="noopener noreferrer"
												aria-label={linkLabel(link)}
												title={linkLabel(link)}
												class="flex h-10 w-10 items-center justify-center text-[var(--arc-muted)] hover:text-[var(--arc-accent)]"
											>
												<Icon icon={linkIcon(link)} class="text-2xl" />
											</a>
										{/if}
									{/each}
								</div>
							{/if}
						</div>
					{/each}
				</div>
			</Panel>
		{/each}
	{/if}

	<Panel title="PROJECT SUB TEAMS">
		<p class="arc-body">
			Members work in sub teams built around the projects they are on. Each sub team page
			lists who is on it and what they are building.
		</p>
		<a href="/subteams" class="arc-btn mt-6 inline-flex items-center gap-2">
			<Icon icon="mdi:account-multiple-outline" class="text-lg" />
			VIEW SUB TEAMS
		</a>
	</Panel>

	<Panel title="JOIN US AND CONTRIBUTE">
		<p class="arc-body">
			Interested in joining the ARC team? We are looking for members who are
			interested and dedicated to working with us. Sign up on Mason360 and join our
			Discord server to get started.
		</p>
		<div class="mt-6 flex flex-wrap gap-3">
			<a href={mason360Url} target="_blank" rel="noopener noreferrer" class="arc-btn">
				SIGN UP ON MASON360
			</a>
			<a href={discordUrl} target="_blank" rel="noopener noreferrer" class="arc-btn-ghost">
				JOIN DISCORD
			</a>
		</div>
	</Panel>
</Page>
