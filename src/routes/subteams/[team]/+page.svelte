<script lang="ts">
	import Icon from "@iconify/svelte";
	import Page from "$lib/theme/Page.svelte";
	import Panel from "$lib/theme/Panel.svelte";
	import Lightbox, { type LightboxImage } from "$lib/theme/Lightbox.svelte";
	import MemberChip from "$lib/components/MemberChip.svelte";
	import ProjectRow from "$lib/components/ProjectRow.svelte";
	import { optimizedImage } from "$lib/image";
	import { defaultSubTeamIcon, type SubTeam, type SubTeamMember } from "$lib/subTeams";
	import type { PageData } from "./$types";

	let { data }: { data: PageData } = $props();

	let team = $derived(data.team as SubTeam);

	let sortedMembers = $derived(
		[...team.members].sort((a, b) => Number(Boolean(b.role)) - Number(Boolean(a.role)) || a.name.localeCompare(b.name))
	);
	let activeProjects = $derived(team.projects.filter((project) => project.status !== "completed"));
	let pastProjects = $derived(team.projects.filter((project) => project.status === "completed"));
	let orderedProjects = $derived([...activeProjects, ...pastProjects]);

	let lightboxIndex = $state<number | null>(null);
	let lightboxImages = $derived<LightboxImage[]>(
		team.images.map((image) => ({
			src: image,
			alt: team.captions[image] || `${team.name} photo`,
			caption: team.captions[image]
		}))
	);

	function memberDetails(member: SubTeamMember) {
		return [member.major, member.year].filter(Boolean).join(" / ");
	}

	function countLabel(count: number, noun: string) {
		return `${count} ${noun}${count === 1 ? "" : "s"}`;
	}
</script>

<Page
	title={team.name}
	heading={team.name}
	description={team.description ||
		`${team.name} is an Autonomous Robotics Club sub team with ${countLabel(team.members.length, "member")} working on ${countLabel(team.projects.length, "project")}.`}
	image={team.images[0] ?? ""}
	crumbs={[{ label: "Team", href: "/team" }, { label: "Sub Teams", href: "/subteams" }, { label: team.name }]}
>
	<div class="-mt-2 flex flex-col gap-3">
		<div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-bold tracking-[0.06em] text-[var(--arc-muted)]">
			<span class="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--arc-accent)] text-[var(--arc-on-accent)]">
				<Icon icon={team.icon || defaultSubTeamIcon} class="text-base" />
			</span>
			<span>{countLabel(team.members.length, "member").toUpperCase()}</span>
			<span class="text-[var(--arc-faint)]">/</span>
			<span>{countLabel(team.projects.length, "project").toUpperCase()}</span>
		</div>
		{#if team.description}
			<p class="arc-body m-0 max-w-3xl">{team.description}</p>
		{/if}
	</div>

	<div class="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
		<Panel title="MEMBERS" padding="p-4 sm:p-5">
			{#if sortedMembers.length === 0}
				<p class="arc-note m-0">Nobody has been added to this sub team yet.</p>
			{:else}
				<div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
					{#each sortedMembers as member, index (member.clubId || `${member.name}-${index}`)}
						<MemberChip
							name={member.name}
							photoUrl={member.photoUrl}
							role={member.role}
							detail={memberDetails(member)}
							href={member.clubId ? `/member/${member.clubId}` : ""}
						/>
					{/each}
				</div>
			{/if}
		</Panel>

		<Panel title="PROJECTS" padding="p-4 sm:p-5">
			{#if orderedProjects.length === 0}
				<p class="arc-note m-0">No projects yet.</p>
			{:else}
				<div class="flex flex-col gap-2">
					{#each orderedProjects as project (project.id)}
						<ProjectRow
							name={project.name}
							href="/projects/{project.slug || project.id}"
							image={project.image}
							completed={project.status === "completed"}
						/>
					{/each}
				</div>
			{/if}
		</Panel>
	</div>

	{#if team.images.length > 0}
		<Panel title="PHOTOS" padding="p-4 sm:p-5">
			<div class="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6">
				{#each team.images as image, index (image)}
					<button
						type="button"
						class="group block cursor-zoom-in overflow-hidden border border-[var(--arc-line)] bg-transparent p-0"
						aria-label="Open {team.captions[image] || 'photo'}"
						onclick={() => (lightboxIndex = index)}
					>
						<img
							src={optimizedImage(image, 384)}
							alt={team.captions[image] || `${team.name} photo`}
							class="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
							loading="lazy"
							decoding="async"
						/>
					</button>
				{/each}
			</div>
		</Panel>
	{/if}
</Page>

<Lightbox images={lightboxImages} bind:openIndex={lightboxIndex} />
