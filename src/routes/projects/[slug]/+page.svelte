<script lang="ts">
	import { onMount } from "svelte";
	import Icon from "@iconify/svelte";
	import Header from "$lib/theme/Header.svelte";
	import Footer from "$lib/theme/Footer.svelte";
	import PageMeta from "$lib/theme/PageMeta.svelte";
	import { projectSchema } from "$lib/structuredData";
	import Breadcrumbs from "$lib/theme/Breadcrumbs.svelte";
	import CopyLinkButton from "$lib/theme/CopyLinkButton.svelte";
	import Lightbox, { type LightboxImage } from "$lib/theme/Lightbox.svelte";
	import ProjectTeam from "$lib/components/ProjectTeam.svelte";
	import ProjectMedia from "$lib/components/ProjectMedia.svelte";
	import ProjectUpdates from "$lib/components/ProjectUpdates.svelte";
	import { discordUrl, type Project } from "$lib/theme/content";
	import { optimizedImage, optimizedSrcset } from "$lib/image";
	import { parseProjectMember } from "$lib/projectMember";
	import { loadProfile, member, type ProjectUpdate } from "$lib/memberSession";
	import { toCaptionMap, type MediaCaption } from "$lib/mediaCaptions";

	type ProjectDetail = Project & {
		updates?: ProjectUpdate[];
		captions?: MediaCaption[];
	};

	let { data }: { data: { project: ProjectDetail } } = $props();

	let project = $derived(data.project);
	let subTeams = $derived(project.subTeams ?? []);
	let updates = $derived(project.updates ?? []);
	let images = $derived(project.images ?? []);
	let videos = $derived(project.videos ?? []);
	let captions = $derived(toCaptionMap(project.captions));
	let coverImage = $derived(images[0]);
	let completed = $derived(project.status === "completed");
	let recruiting = $derived(Boolean(project.lookingForMembers) && !completed);

	let teamSize = $derived.by(() => {
		const names = new Set<string>();
		const entries = [...(project.teamMembers ?? []), ...subTeams.flatMap((team) => team.members ?? [])];
		for (const entry of entries) {
			const name = parseProjectMember(entry).name.trim().toLowerCase();
			if (name) names.add(name);
		}
		return names.size;
	});

	let startedYear = $derived(project.createdAt ? String(new Date(project.createdAt).getFullYear()) : "");

	let facts = $derived(
		[
			{ label: "STATUS", value: completed ? "Completed" : "Active", icon: completed ? "mdi:check-circle-outline" : "mdi:progress-wrench" },
			{ label: "STARTED", value: startedYear, icon: "mdi:calendar-outline" },
			{ label: "TEAM", value: teamSize ? `${teamSize} ${teamSize === 1 ? "person" : "people"}` : "", icon: "mdi:account-group-outline" },
			{ label: "UPDATES", value: updates.length ? String(updates.length) : "", icon: "mdi:bullhorn-outline" }
		].filter((fact) => fact.value)
	);

	let canPostUpdate = $derived.by(() => {
		const clubId = $member?.clubId;
		if (!clubId) return false;
		const entries = [...(project.teamMembers ?? []), ...subTeams.flatMap((team) => team.members ?? [])];
		return entries.some((entry) => parseProjectMember(entry).clubId === clubId);
	});

	let hasSidebar = $derived(teamSize > 0 || Boolean(project.requirements?.length));

	let lightboxIndex = $state<number | null>(null);
	let lightboxImages = $derived<LightboxImage[]>(
		images.map((image) => ({ src: image, alt: captions[image] || project.name, caption: captions[image] }))
	);

	function stripHtml(html: string): string {
		return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
	}

	let metaDescription = $derived(
		project.description
			? stripHtml(project.description)
			: `${project.name} is ${completed ? "a past" : "an active"} Autonomous Robotics Club project${
					subTeams.length ? ` by ${subTeams.map((team) => team.name).join(", ")}` : ""
				}.`
	);

	const factColumns: Record<number, string> = {
		1: "sm:grid-cols-1",
		2: "sm:grid-cols-2",
		3: "sm:grid-cols-3",
		4: "sm:grid-cols-4"
	};

	onMount(() => {
		loadProfile();
	});
</script>

<PageMeta
	title={project.name}
	description={metaDescription}
	image={coverImage}
	imageAlt={project.name}
	jsonLd={projectSchema({
		name: project.name,
		description: metaDescription,
		path: `/projects/${project.slug || project.id}`,
		image: coverImage,
		repoUrl: project.repoUrl,
		createdAt: project.createdAt
	})}
/>

<div class="arc-page">
	<Header />

	<main class="arc-shell flex flex-col gap-6 py-8 sm:py-12">
		<Breadcrumbs crumbs={[{ label: "Projects", href: "/projects" }, { label: project.name }]} />

		<div class="arc-grid md:grid-cols-6">
			{#if coverImage}
				<button
					type="button"
					class="block cursor-zoom-in border-none bg-transparent p-0 md:col-span-6"
					aria-label="Open cover image"
					onclick={() => (lightboxIndex = 0)}
				>
					<img
						src={optimizedImage(coverImage, 1920)}
						srcset={optimizedSrcset(coverImage, 1920)}
						sizes="(min-width: 1120px) 1120px, 100vw"
						alt={project.name}
						class="h-[220px] w-full object-cover sm:h-[320px] md:h-[400px]"
						fetchpriority="high"
						decoding="async"
					/>
				</button>
			{/if}

			<section class="bg-[var(--arc-surface)] p-5 sm:p-8 md:col-span-6">
				<div class="flex flex-wrap gap-2">
					{#if project.competition}
						<span class="arc-tag-accent">
							<Icon icon="mdi:trophy-outline" class="text-sm" />
							COMPETITION
						</span>
					{/if}
					{#if recruiting}
						<span class="arc-tag-accent">
							<Icon icon="mdi:account-plus-outline" class="text-sm" />
							LOOKING FOR MEMBERS
						</span>
					{/if}
					{#if completed}
						<span class="arc-tag">PAST PROJECT</span>
					{/if}
					{#each subTeams as subTeam (subTeam.id)}
						<a
							href="/subteams/{subTeam.slug || subTeam.id}"
							class="arc-tag no-underline hover:border-[var(--arc-accent)] hover:text-[var(--arc-accent)]"
						>
							{subTeam.name.toUpperCase()}
						</a>
					{/each}
				</div>

				<h1 class="arc-h1 mt-4">{project.name}</h1>

				<div class="mt-6 flex flex-wrap items-center gap-3">
					{#if project.repoUrl}
						<a href={project.repoUrl} target="_blank" rel="noopener noreferrer" class="arc-btn inline-flex items-center gap-2">
							<Icon icon="mdi:github" class="text-lg" />
							REPOSITORY
						</a>
					{/if}
					{#if recruiting}
						<a href={discordUrl} target="_blank" rel="noopener noreferrer" class="arc-btn-ghost inline-flex items-center gap-2">
							<Icon icon="mdi:discord" class="text-lg" />
							ASK TO JOIN
						</a>
					{/if}
					{#each project.links ?? [] as link (link.url)}
						<a href={link.url} target="_blank" rel="noopener noreferrer" class="arc-btn-small inline-flex items-center gap-2">
							<Icon icon="mdi:open-in-new" class="text-base" />
							{link.label.toUpperCase()}
						</a>
					{/each}
					<CopyLinkButton />
				</div>
			</section>

			{#if facts.length > 0}
				<div class="grid gap-[2px] md:col-span-6 {facts.length % 2 === 0 ? 'grid-cols-2' : 'grid-cols-1'} {factColumns[facts.length]}">
					{#each facts as fact (fact.label)}
						<div class="flex items-center gap-3 bg-[var(--arc-surface)] px-5 py-4">
							<Icon icon={fact.icon} class="shrink-0 text-2xl text-[var(--arc-accent)]" />
							<div class="min-w-0">
								<div class="arc-label text-[10px]">{fact.label}</div>
								<div class="truncate text-[15px] font-bold text-[var(--arc-ink)]">{fact.value}</div>
							</div>
						</div>
					{/each}
				</div>
			{/if}

			{#if project.description}
				<section class="bg-[var(--arc-surface)] p-5 sm:p-8 {hasSidebar ? 'md:col-span-4' : 'md:col-span-6'}">
					<h2 class="arc-h2">ABOUT</h2>
					<div
						class="prose prose-sm md:prose-base mt-4 max-w-none text-[var(--arc-ink-2)] prose-p:my-2 prose-ul:my-2 prose-ol:my-2 prose-li:my-0"
					>
						{@html project.description}
					</div>
				</section>
			{/if}

			{#if hasSidebar}
				<div class="flex flex-col gap-[2px] {project.description ? 'md:col-span-2' : 'md:col-span-6'}">
					{#if project.requirements?.length}
						<section class="bg-[var(--arc-surface)] p-5 sm:p-6">
							<h2 class="arc-h2 text-[1.1rem]">REQUIREMENTS</h2>
							<ul class="m-0 mt-4 flex list-none flex-col gap-2 p-0">
								{#each project.requirements as requirement}
									<li class="flex items-start gap-2 text-[14px] leading-[1.5] font-medium text-[var(--arc-ink-2)]">
										<Icon icon="mdi:check-circle-outline" class="mt-0.5 shrink-0 text-[var(--arc-accent)]" />
										<span>{requirement}</span>
									</li>
								{/each}
							</ul>
						</section>
					{/if}

					{#if teamSize > 0}
						<section class="flex-1 bg-[var(--arc-surface)] p-5 sm:p-6">
							<h2 class="arc-h2 text-[1.1rem]">TEAM</h2>
							<div class="mt-4">
								<ProjectTeam teamMembers={project.teamMembers ?? []} {subTeams} />
							</div>
						</section>
					{/if}
				</div>
			{/if}

			{#if images.length > 1 || videos.length > 0}
				<section class="bg-[var(--arc-surface)] p-5 sm:p-8 md:col-span-6">
					<h2 class="arc-h2">MEDIA</h2>
					<div class="mt-4">
						<ProjectMedia
							images={images.slice(1)}
							{videos}
							{captions}
							fallbackAlt={project.name}
							onOpenImage={(index) => (lightboxIndex = index + 1)}
						/>
					</div>
				</section>
			{/if}

			<ProjectUpdates
				projectId={project.id}
				projectSubTeamIds={subTeams.map((team) => team.id)}
				{updates}
				canPost={canPostUpdate}
			/>
		</div>
	</main>

	<Footer />
</div>

<Lightbox images={lightboxImages} bind:openIndex={lightboxIndex} />
