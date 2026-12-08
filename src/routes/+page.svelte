<script lang="ts">
	import { onMount } from "svelte";
	import Icon from "@iconify/svelte";
	import Header from "$lib/theme/Header.svelte";
	import Footer from "$lib/theme/Footer.svelte";
	import PageMeta from "$lib/theme/PageMeta.svelte";
	import Skeleton from "$lib/theme/Skeleton.svelte";
	import DroneScan from "$lib/components/DroneScan.svelte";
	import ModelTile from "$lib/components/ModelTile.svelte";
	import HomeStats from "$lib/components/HomeStats.svelte";
	import MeetingInfoCard from "$lib/components/MeetingInfoCard.svelte";
	import NextEventCard from "$lib/components/NextEventCard.svelte";
	import JoinSteps from "$lib/components/JoinSteps.svelte";
	import ProjectCard from "$lib/components/ProjectCard.svelte";
	import SponsorWall from "$lib/components/SponsorWall.svelte";
	import type { ClubEvent } from "$lib/components/EventList.svelte";
	import { optimizedImage } from "$lib/image";
	import { organizationSchema } from "$lib/structuredData";
	import { loadSubTeams } from "$lib/subTeams";
	import { apiRoot, discordUrl, emptyContent, loadClubContent, type ClubContent, type Project } from "$lib/theme/content";

	const featuredCount = 3;

	let content = $state<ClubContent>(emptyContent);
	let upcomingEvents = $state<ClubEvent[]>([]);
	let subTeamCount = $state(0);
	let memberCount = $state(0);
	let loading = $state(true);

	let nextEvent = $derived(upcomingEvents[0] ?? null);
	let laterEvents = $derived(upcomingEvents.slice(1, 4));

	let featuredProjects = $derived.by(() => {
		const score = (project: Project) =>
			Number(Boolean(project.competition)) * 2 + Number(Boolean(project.lookingForMembers)) + Number(Boolean(project.images?.length));
		return content.projects
			.filter((project) => project.status !== "completed")
			.map((project, index) => ({ project, index }))
			.sort((a, b) => score(b.project) - score(a.project) || a.index - b.index)
			.slice(0, featuredCount)
			.map((entry) => entry.project);
	});

	async function loadEvents(): Promise<ClubEvent[]> {
		try {
			const res = await fetch(`${apiRoot}/public/club/events`, { cache: "no-store" });
			if (!res.ok) return [];
			return (await res.json()).upcoming ?? [];
		} catch (error) {
			console.error("Error fetching events:", error);
			return [];
		}
	}

	function shortDate(dateText: string) {
		return new Date(dateText).toLocaleDateString("en-US", {
			weekday: "short",
			month: "short",
			day: "numeric",
			timeZone: "America/New_York"
		});
	}

	async function loadMemberCount(): Promise<number> {
		try {
			const res = await fetch("/member-count.json");
			return res.ok ? Number((await res.json()).members ?? 0) : 0;
		} catch {
			return 0;
		}
	}

	onMount(async () => {
		const [club, events, subTeams, members] = await Promise.all([
			loadClubContent(),
			loadEvents(),
			loadSubTeams(fetch),
			loadMemberCount()
		]);
		content = club;
		upcomingEvents = events;
		subTeamCount = subTeams.length;
		memberCount = members || club.memberCount;
		loading = false;
	});
</script>

<PageMeta jsonLd={organizationSchema(content.socialLinks.map((link) => link.url))} />

<DroneScan />

<div class="arc-page">
	<Header />

	<main class="arc-shell flex flex-col gap-6 py-8 sm:py-12">
		<section class="arc-panel grid grid-cols-1 overflow-hidden md:grid-cols-[minmax(0,1fr)_minmax(0,360px)]">
			<div class="flex flex-col justify-center p-6 sm:p-10">
				<div class="arc-label text-[var(--arc-muted)]">GEORGE MASON UNIVERSITY</div>
				<h1 class="mt-3 text-[2rem] leading-[1.15] font-bold sm:text-[2.8rem]">Autonomous Robotics Club</h1>
				{#if content.whatWeDo}
					<div class="arc-label mt-3 text-[13px] text-[var(--arc-accent)]">{content.whatWeDo.toUpperCase()}</div>
				{/if}
				{#if content.missionStatement}
					<p class="arc-body m-0 mt-4 max-w-xl text-[16px]">{content.missionStatement}</p>
				{/if}
				<div class="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
					<a href={discordUrl} target="_blank" rel="noopener noreferrer" class="arc-btn inline-flex items-center justify-center gap-2">
						<Icon icon="mdi:discord" class="text-lg" />
						JOIN THE CLUB
					</a>
					<a href="/projects" class="arc-btn-ghost">VIEW PROJECTS</a>
				</div>
			</div>
			<div class="relative hidden min-h-[280px] border-l-2 border-[var(--arc-line)] bg-[var(--arc-fill)] md:block">
				<div class="absolute inset-0">
					<ModelTile kind="drone" />
				</div>
				<img
					src={optimizedImage("/logos/logooo.png", 256)}
					alt=""
					width="64"
					height="64"
					fetchpriority="high"
					decoding="async"
					class="pointer-events-none absolute right-4 bottom-4 h-16 w-16 object-contain"
				/>
			</div>
		</section>

		{#if loading}
			<div class="arc-panel p-5"><Skeleton variant="rows" count={2} /></div>
		{:else}
			<HomeStats projects={content.projects.length} members={memberCount} subTeams={subTeamCount} />

			<div class="grid grid-cols-1 gap-6 md:grid-cols-2">
				<div class="flex min-w-0 flex-col gap-3">
					{#if nextEvent}
						<NextEventCard event={nextEvent} />
					{:else}
						<section class="arc-panel flex flex-1 flex-col items-center justify-center gap-2 p-8 text-center">
							<Icon icon="mdi:calendar-blank-outline" class="text-3xl text-[var(--arc-line)]" />
							<p class="arc-note m-0">No upcoming events scheduled.</p>
						</section>
					{/if}
					{#if laterEvents.length > 0}
						<div class="arc-panel">
							<ul class="m-0 list-none divide-y divide-[var(--arc-line-soft)] p-0">
								{#each laterEvents as event, index (`${event.id}-${index}`)}
									<li>
										<a href="/events/{event.id}" class="group flex items-center gap-4 px-5 py-2.5 no-underline hover:bg-[var(--arc-fill)]">
											<span class="w-[92px] shrink-0 text-[12px] font-bold tracking-[0.06em] text-[var(--arc-accent)]">
												{shortDate(event.date).toUpperCase()}
											</span>
											<span class="min-w-0 flex-1 truncate text-[14px] font-medium text-[var(--arc-ink)] group-hover:text-[var(--arc-accent)]">
												{event.title}
											</span>
											<Icon icon="mdi:chevron-right" class="shrink-0 text-lg text-[var(--arc-faint)]" />
										</a>
									</li>
								{/each}
							</ul>
							<a href="/events" class="arc-link flex items-center justify-center gap-1 border-t border-[var(--arc-line)] py-2.5">
								ALL EVENTS
								<Icon icon="mdi:chevron-right" class="text-base" />
							</a>
						</div>
					{/if}
				</div>
				<MeetingInfoCard location={content.location} schedule={content.schedule} socialLinks={content.socialLinks} />
			</div>

			<section class="arc-panel">
				<div class="arc-panel-head">
					<h2 class="arc-h2">HOW TO JOIN</h2>
					<a href="/faq" class="arc-link">NEW MEMBER FAQ</a>
				</div>
				<div class="p-4 sm:p-6">
					<JoinSteps />
				</div>
			</section>

			{#if featuredProjects.length > 0}
				<section class="arc-panel">
					<div class="arc-panel-head">
						<h2 class="arc-h2">WHAT WE ARE BUILDING</h2>
						<a href="/projects" class="arc-link inline-flex items-center gap-1">
							ALL PROJECTS
							<Icon icon="mdi:chevron-right" class="text-base" />
						</a>
					</div>
					<div class="grid grid-cols-1 gap-5 p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
						{#each featuredProjects as project (project.id)}
							<ProjectCard {project} />
						{/each}
					</div>
				</section>
			{/if}
		{/if}

		<section class="arc-panel">
			<div class="arc-panel-head">
				<h2 class="arc-h2">WATCH</h2>
			</div>
			<div class="grid grid-cols-1 gap-4 p-4 sm:p-6 md:grid-cols-2">
				<figure class="m-0">
					<div class="aspect-video w-full border border-[var(--arc-line)]">
						<iframe
							src="https://www.youtube.com/embed/J9QkS8nLYy0"
							title="2026 East Coast Autonomous Vehicle Competition"
							allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
							referrerpolicy="strict-origin-when-cross-origin"
							allowfullscreen
							loading="lazy"
							class="h-full w-full border-none"
						></iframe>
					</div>
					<figcaption class="arc-label mt-2 text-[11px]">2026 EAST COAST AVC</figcaption>
				</figure>
				<figure class="m-0">
					<div class="aspect-video w-full border border-[var(--arc-line)]">
						<iframe
							src="https://www.youtube.com/embed/iIVQBmexkuU?si=0iO24cZmjIBcFMSx"
							title="Autonomous Robotics Club video"
							allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
							referrerpolicy="strict-origin-when-cross-origin"
							allowfullscreen
							loading="lazy"
							class="h-full w-full border-none"
						></iframe>
					</div>
					<figcaption class="arc-label mt-2 text-[11px]">CLUB VIDEO</figcaption>
				</figure>
			</div>
		</section>

		{#if content.sponsors.length > 0 || content.partners.length > 0}
			<div class="arc-grid md:grid-cols-6">
				{#if content.sponsors.length > 0}

					<section class="bg-[var(--arc-surface)] p-5 sm:p-8 md:col-span-6">
						<div class="flex flex-wrap items-baseline justify-between gap-4">
							<h2 class="arc-h2">OUR SPONSORS</h2>
							<a href="/partners" class="arc-link inline-flex items-center gap-1">
								BECOME A SPONSOR
								<Icon icon="mdi:chevron-right" class="text-base" />
							</a>
						</div>
						<div class="mt-6">
							<SponsorWall sponsors={content.sponsors} centered />
						</div>
					</section>

				{/if}

				{#if content.partners.length > 0}
					<section class="bg-[var(--arc-surface)] p-5 sm:p-8 md:col-span-6">
						<div class="flex flex-wrap items-baseline justify-between gap-4">
							<h2 class="arc-h2">OUR PARTNERS</h2>
							<a href="/partners" class="arc-link inline-flex items-center gap-1">
								ALL PARTNERS
								<Icon icon="mdi:chevron-right" class="text-base" />
							</a>
						</div>
						<div class="mt-6 flex flex-wrap items-start justify-center gap-6 sm:gap-10">
							{#each content.partners as partner (partner.name)}
								<svelte:element
									this={partner.slug ? "a" : "div"}
									href={partner.slug ? `/partner/${partner.slug}` : undefined}
									class="flex flex-col items-center gap-2 no-underline"
								>
									<img
										src={optimizedImage(partner.imageUrl, 640)}
										alt={partner.name}
										class="h-20 w-auto max-w-full object-contain transition-opacity hover:opacity-80 sm:h-32 sm:max-w-[320px]"
										loading="lazy"
										decoding="async"
									/>
									<span class="arc-label text-center font-bold">{partner.name}</span>
								</svelte:element>
							{/each}
						</div>
					</section>
				{/if}
			</div>
		{/if}
	</main>

	<Footer />
</div>
