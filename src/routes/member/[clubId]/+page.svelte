<script lang="ts">
	import Icon from "@iconify/svelte";
	import Header from "$lib/theme/Header.svelte";
	import Footer from "$lib/theme/Footer.svelte";
	import PageMeta from "$lib/theme/PageMeta.svelte";
	import { personSchema } from "$lib/structuredData";
	import Breadcrumbs from "$lib/theme/Breadcrumbs.svelte";
	import CopyLinkButton from "$lib/theme/CopyLinkButton.svelte";
	import Lightbox, { type LightboxImage } from "$lib/theme/Lightbox.svelte";
	import ProjectRow from "$lib/components/ProjectRow.svelte";
	import { optimizedImage } from "$lib/image";
	import { formatDuration } from "$lib/duration";
	import { socialLinkIcon, socialLinkLabel } from "$lib/socialLink";
	import type { PublicMemberProfile } from "$lib/memberSession";

	let { data }: { data: { profile: PublicMemberProfile } } = $props();

	let profile = $derived(data.profile);
	let subTeams = $derived(profile.subTeams ?? []);
	let gallery = $derived(profile.gallery ?? []);
	let projects = $derived(
		[...profile.projects].sort((a, b) => Number(a.status === "completed") - Number(b.status === "completed"))
	);
	let details = $derived([profile.major, profile.year].filter(Boolean).join(" / "));

	let stats = $derived([
		{ label: "TIME LOGGED", value: formatDuration(profile.minutesLogged), icon: "mdi:clock-outline" },
		{ label: "MEETINGS", value: String(profile.meetingsAttended), icon: "mdi:calendar-check-outline" },
		{ label: "PROJECTS", value: String(profile.projects.length), icon: "mdi:folder-outline" },
		{ label: "SUB TEAMS", value: String(subTeams.length), icon: "mdi:account-multiple-outline" }
	]);

	let galleryImages = $derived(gallery.filter((item) => item.type !== "video"));
	let galleryVideos = $derived(gallery.filter((item) => item.type === "video"));
	let lightboxIndex = $state<number | null>(null);
	let lightboxImages = $derived<LightboxImage[]>(
		galleryImages.map((item) => ({ src: item.url, alt: item.caption || profile.name, caption: item.caption }))
	);

	function joinedLabel(value: string | null): string {
		if (!value) return "";
		return new Date(value).toLocaleDateString("en-US", { month: "long", year: "numeric" });
	}

	let profileSummary = $derived(
		[
			`ARC member ${profile.clubId}`,
			details,
			subTeams.length > 0 ? `Sub teams: ${subTeams.map((team) => team.name).join(", ")}` : "",
			profile.minutesLogged > 0 ? `${formatDuration(profile.minutesLogged)} logged` : ""
		]
			.filter(Boolean)
			.join(" / ")
	);

	let metaDescription = $derived(
		profile.bio ? `${profileSummary}. ${profile.bio}`.slice(0, 200) : `${profile.name} / ${profileSummary}.`
	);
</script>

<PageMeta
	title={profile.name}
	description={metaDescription}
	image={profile.photoUrl}
	imageAlt={profile.name}
	type="profile"
	jsonLd={personSchema({
		name: profile.name,
		path: `/member/${profile.clubId}`,
		image: profile.photoUrl,
		description: profile.bio,
		jobTitle: subTeams[0]?.role,
		links: profile.links.map((link) => link.url).filter(Boolean)
	})}
/>

<div class="arc-page">
	<Header />

	<main class="arc-shell flex flex-col gap-6 py-8 sm:py-12">
		<Breadcrumbs crumbs={[{ label: "Team", href: "/team" }, { label: profile.name }]} />

		<div class="arc-grid">
			<section class="flex flex-col gap-5 bg-[var(--arc-surface)] p-5 sm:flex-row sm:items-center sm:p-8">
				{#if profile.photoUrl}
					<img
						src={optimizedImage(profile.photoUrl, 384)}
						alt={profile.name}
						class="h-28 w-28 shrink-0 self-center rounded-2xl border border-[var(--arc-line)] object-cover sm:self-auto"
						decoding="async"
					/>
				{:else}
					<div
						class="flex h-28 w-28 shrink-0 items-center justify-center self-center rounded-2xl border border-[var(--arc-line)] bg-[var(--arc-fill)] sm:self-auto"
					>
						<Icon icon="mdi:account" class="text-5xl text-[var(--arc-faint)]" />
					</div>
				{/if}

				<div class="min-w-0 flex-1 text-center sm:text-left">
					<h1 class="arc-h1">{profile.name}</h1>
					<div
						class="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[13px] text-[var(--arc-muted)] sm:justify-start"
					>
						<span class="font-bold tracking-[0.08em] text-[var(--arc-accent)]">{profile.clubId}</span>
						{#if details}
							<span>{details}</span>
						{/if}
						{#if profile.joinedAt}
							<span>Since {joinedLabel(profile.joinedAt)}</span>
						{/if}
					</div>

					{#if subTeams.length > 0}
						<div class="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
							{#each subTeams as subTeam (subTeam.id)}
								<a
									href="/subteams/{subTeam.slug || subTeam.id}"
									class="arc-tag no-underline hover:border-[var(--arc-accent)] hover:text-[var(--arc-accent)]"
								>
									{subTeam.name.toUpperCase()}{subTeam.role ? ` / ${subTeam.role.toUpperCase()}` : ""}
								</a>
							{/each}
						</div>
					{/if}
				</div>

				<div class="flex shrink-0 flex-wrap items-center justify-center gap-2 sm:max-w-[220px] sm:justify-end">
						{#if profile.email}
							<a href="mailto:{profile.email}" class="arc-icon-btn" aria-label="Email {profile.name}" title={profile.email}>
								<Icon icon="mdi:email-outline" class="text-lg" />
							</a>
						{/if}
						{#each profile.links as link (link.url)}
							<a
								href={link.url}
								target="_blank"
								rel="noopener noreferrer"
								class="arc-icon-btn"
								aria-label={socialLinkLabel(link)}
								title={socialLinkLabel(link)}
							>
								<Icon icon={socialLinkIcon(link)} class="text-lg" />
							</a>
						{/each}
					<CopyLinkButton label="SHARE" shareTitle="{profile.name} / Autonomous Robotics Club" />
				</div>
			</section>

			<div class="grid grid-cols-2 gap-[2px] sm:grid-cols-4">
				{#each stats as stat (stat.label)}
					<div class="flex items-center gap-3 bg-[var(--arc-surface)] px-5 py-4">
						<Icon icon={stat.icon} class="shrink-0 text-2xl text-[var(--arc-accent)]" />
						<div class="min-w-0">
							<div class="truncate text-[18px] leading-tight font-bold text-[var(--arc-ink)]">{stat.value}</div>
							<div class="arc-label text-[10px]">{stat.label}</div>
						</div>
					</div>
				{/each}
			</div>
		</div>

		<div class="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
			<div class="flex min-w-0 flex-col gap-6">
				{#if profile.bio}
					<section class="arc-panel p-5 sm:p-6">
						<h2 class="arc-h2 text-[1.1rem]">ABOUT</h2>
						<p class="arc-body m-0 mt-3 text-[15px] whitespace-pre-line">{profile.bio}</p>
					</section>
				{/if}

				{#if gallery.length > 0}
					<section class="arc-panel p-5 sm:p-6">
						<h2 class="arc-h2 text-[1.1rem]">WORK</h2>
						{#if galleryImages.length > 0}
							<div class="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
								{#each galleryImages as item, index (item.url)}
									<button
										type="button"
										class="group block cursor-zoom-in overflow-hidden border border-[var(--arc-line)] bg-transparent p-0"
										aria-label="Open {item.caption || 'image'}"
										onclick={() => (lightboxIndex = index)}
									>
										<img
											src={optimizedImage(item.url, 384)}
											alt={item.caption || profile.name}
											class="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
											loading="lazy"
											decoding="async"
										/>
									</button>
								{/each}
							</div>
						{/if}
						{#if galleryVideos.length > 0}
							<div class="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
								{#each galleryVideos as item (item.url)}
									<figure class="m-0">
										<video src={item.url} controls preload="metadata" class="aspect-video w-full bg-black">
											<track kind="captions" />
										</video>
										{#if item.caption}
											<figcaption class="mt-1 text-[13px] text-[var(--arc-muted)]">{item.caption}</figcaption>
										{/if}
									</figure>
								{/each}
							</div>
						{/if}
					</section>
				{/if}

				{#if !profile.bio && gallery.length === 0}
					<section class="arc-panel flex flex-col items-center gap-2 p-8 text-center">
						<Icon icon="mdi:account-details-outline" class="text-3xl text-[var(--arc-line)]" />
						<p class="arc-note m-0">{profile.name} has not added a bio or work yet.</p>
					</section>
				{/if}
			</div>

			<section class="arc-panel self-start p-5 sm:p-6">
				<h2 class="arc-h2 text-[1.1rem]">PROJECTS</h2>
				{#if projects.length === 0}
					<p class="arc-note m-0 mt-3">Not on a project team yet.</p>
					<a class="arc-link mt-3 inline-flex items-center gap-1" href="/projects">
						BROWSE PROJECTS
						<Icon icon="mdi:chevron-right" class="text-base" />
					</a>
				{:else}
					<div class="mt-4 flex flex-col gap-2">
						{#each projects as project (project.id)}
							<ProjectRow
								name={project.name}
								href="/projects/{project.slug || project.id}"
								subtitle={project.role}
								completed={project.status === "completed"}
							/>
						{/each}
					</div>
				{/if}
			</section>
		</div>
	</main>

	<Footer />
</div>

<Lightbox images={lightboxImages} bind:openIndex={lightboxIndex} />
