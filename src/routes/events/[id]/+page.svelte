<script lang="ts">
	import Icon from "@iconify/svelte";
	import Header from "$lib/theme/Header.svelte";
	import Footer from "$lib/theme/Footer.svelte";
	import PageMeta from "$lib/theme/PageMeta.svelte";
	import { eventSchema } from "$lib/structuredData";
	import Breadcrumbs from "$lib/theme/Breadcrumbs.svelte";
	import AddToCalendar from "$lib/theme/AddToCalendar.svelte";
	import CopyLinkButton from "$lib/theme/CopyLinkButton.svelte";
	import LocationLink from "$lib/theme/LocationLink.svelte";
	import { mapsLink } from "$lib/maps";

	type Section = { title: string; content: string };
	type EventSubTeam = { id: string; name: string; slug?: string };

	type EventDetail = {
		id: string;
		title: string;
		date: string;
		timeRange: string;
		startTime?: string;
		endTime?: string;
		location: string;
		mapsUrl?: string;
		description: string;
		subTeams?: EventSubTeam[];
		rsvpUrl?: string;
		eventAddress?: string;
		parkingAddress?: string;
		parkingInfo?: string;
		sections: Section[];
		recurring?: boolean;
		recurrenceSummary?: string;
		upcomingDates?: string[];
	};

	let { data }: { data: { event: EventDetail } } = $props();

	let event = $derived(data.event);

	function stripHtml(html: string): string {
		return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
	}

	function formatDate(dateStr: string) {
		return new Date(dateStr).toLocaleDateString("en-US", {
			weekday: "long",
			month: "long",
			day: "numeric",
			year: "numeric",
			timeZone: "America/New_York"
		});
	}

	let metaDescription = $derived(
		[
			[formatDate(event.date), event.timeRange, event.location].filter(Boolean).join(" / "),
			stripHtml(event.description ?? "")
		]
			.filter(Boolean)
			.join(". ")
	);
</script>

<PageMeta
	title={event.title}
	description={metaDescription}
	jsonLd={eventSchema(event, `/events/${event.id}`)}
/>

<div class="arc-page">
	<Header />

	<main class="arc-shell py-8 sm:py-12">
		<div class="arc-grid md:grid-cols-6">
			<section class="bg-[var(--arc-surface)] p-5 sm:p-8 md:col-span-6 md:p-12">
				<Breadcrumbs crumbs={[{ label: "Events", href: "/events" }, { label: event.title }]} />

				<h1 class="arc-h1 mt-5">{event.title.toUpperCase()}</h1>

				{#if (event.subTeams ?? []).length > 0}
					<div class="mt-4 flex flex-wrap gap-2">
						{#each event.subTeams ?? [] as subTeam (subTeam.id)}
							<a
								href="/subteams/{subTeam.slug || subTeam.id}"
								class="border border-[var(--arc-line)] bg-[var(--arc-fill)] px-3 py-1 text-[12px] font-bold tracking-[0.08em] text-[var(--arc-ink-2)] no-underline hover:border-[var(--arc-accent)] hover:text-[var(--arc-accent)]"
							>
								{subTeam.name.toUpperCase()}
							</a>
						{/each}
					</div>
				{/if}

				<div class="mt-6 flex flex-wrap gap-2">
					<AddToCalendar {event} />
					<CopyLinkButton />
				</div>

				{#if event.rsvpUrl}
					<a
						href={event.rsvpUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="arc-btn mt-8"
					>
						RSVP FOR THIS EVENT
					</a>
				{/if}
			</section>

			<div class="bg-[var(--arc-surface)] px-6 py-5 md:col-span-2">
				<div class="arc-label">{event.recurring ? "NEXT DATE" : "DATE"}</div>
				<div class="mt-2 text-[15px] font-medium">{formatDate(event.date)}</div>
				{#if event.recurring && event.recurrenceSummary}
					<div class="mt-2 text-[13px] font-medium text-[var(--arc-muted)]">
						{event.recurrenceSummary}
					</div>
				{/if}
			</div>

			<div class="bg-[var(--arc-surface)] px-6 py-5 md:col-span-2">
				<div class="arc-label">TIME</div>
				<div class="mt-2 text-[15px] font-medium">{event.timeRange}</div>
			</div>

			<div class="bg-[var(--arc-surface)] px-6 py-5 md:col-span-2">
				<div class="arc-label">LOCATION</div>
				<div class="mt-2 text-[15px] font-medium">
					<LocationLink location={event.location} mapsUrl={event.mapsUrl} showIcon={false} />
				</div>
			</div>

			{#if event.recurring && (event.upcomingDates ?? []).length > 1}
				<section class="bg-[var(--arc-surface)] p-5 sm:p-8 md:col-span-6">
					<h2 class="arc-h2">UPCOMING DATES</h2>
					<div class="mt-4 flex flex-wrap gap-2">
						{#each event.upcomingDates ?? [] as occurrence (occurrence)}
							<span
								class="border border-[var(--arc-line)] bg-[var(--arc-fill)] px-3 py-1.5 text-[14px] font-medium text-[var(--arc-ink-2)]"
							>
								{formatDate(occurrence)}
							</span>
						{/each}
					</div>
				</section>
			{/if}

			{#if event.description}
				<section class="bg-[var(--arc-surface)] p-5 sm:p-8 md:col-span-6">
					<h2 class="arc-h2">ABOUT THIS EVENT</h2>
					<div class="prose prose-sm md:prose-base max-w-none text-[var(--arc-ink-2)] mt-4">{@html event.description}</div>
				</section>
			{/if}

			{#each event.sections ?? [] as section}
				<section class="bg-[var(--arc-surface)] p-5 sm:p-8 md:col-span-6">
					<h2 class="arc-h2">{section.title.toUpperCase()}</h2>
					<div class="prose prose-sm md:prose-base max-w-none text-[var(--arc-ink-2)] mt-4">{@html section.content}</div>
				</section>
			{/each}

			{#if event.eventAddress}
				<section
					class="bg-[var(--arc-surface)] p-5 sm:p-8 {event.parkingAddress
						? 'md:col-span-3'
						: 'md:col-span-6'}"
				>
					<h2 class="arc-h2">EVENT ADDRESS</h2>
					<div class="prose prose-sm md:prose-base max-w-none text-[var(--arc-ink-2)] mt-4">{@html event.eventAddress}</div>
					<a
						href={mapsLink(stripHtml(event.eventAddress), event.mapsUrl)}
						target="_blank"
						rel="noopener noreferrer"
						class="arc-btn-small mt-4 inline-flex items-center gap-2"
					>
						<Icon icon="mdi:google-maps" class="text-base" />
						OPEN IN GOOGLE MAPS
					</a>
				</section>
			{/if}

			{#if event.parkingAddress}
				<section
					class="bg-[var(--arc-surface)] p-5 sm:p-8 {event.eventAddress
						? 'md:col-span-3'
						: 'md:col-span-6'}"
				>
					<h2 class="arc-h2">PARKING</h2>
					{#if event.parkingInfo}
						<div class="prose prose-sm md:prose-base max-w-none text-[var(--arc-ink-2)] font-bold mt-3">{@html event.parkingInfo}</div>
					{/if}
					<div class="prose prose-sm md:prose-base max-w-none text-[var(--arc-ink-2)] mt-4">{@html event.parkingAddress}</div>
					<a
						href={mapsLink(stripHtml(event.parkingAddress))}
						target="_blank"
						rel="noopener noreferrer"
						class="arc-btn-small mt-4 inline-flex items-center gap-2"
					>
						<Icon icon="mdi:car-outline" class="text-base" />
						DIRECTIONS TO PARKING
					</a>
				</section>
			{/if}

			<section class="bg-[var(--arc-surface)] p-5 sm:p-8 md:col-span-6">
				<div class="flex flex-wrap items-center justify-between gap-4">
					<h2 class="arc-h2">
						{event.rsvpUrl ? "RESERVE YOUR SPOT" : "SEE THE FULL SCHEDULE"}
					</h2>
					<div class="flex flex-wrap gap-3">
						{#if event.rsvpUrl}
							<a
								href={event.rsvpUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="arc-btn"
							>
								RSVP HERE
							</a>
						{/if}
						<a href="/events" class="arc-btn-ghost">ALL EVENTS</a>
					</div>
				</div>
			</section>
		</div>
	</main>

	<Footer />
</div>
