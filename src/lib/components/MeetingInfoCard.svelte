<script lang="ts">
	import Icon from "@iconify/svelte";
	import LocationLink from "$lib/theme/LocationLink.svelte";
	import { socialColor, socialIcon, socialLabel, type ScheduleEntry, type SocialLink } from "$lib/theme/content";

	let {
		location,
		schedule,
		socialLinks
	}: { location: string; schedule: ScheduleEntry[]; socialLinks: SocialLink[] } = $props();
</script>

<section class="arc-panel flex flex-col">
	<div class="arc-label border-b border-[var(--arc-line)] px-5 py-3 text-[11px]">WHERE AND WHEN</div>
	<div class="flex flex-1 flex-col gap-3 px-5 py-4 text-[14px] font-medium text-[var(--arc-ink-2)]">
		{#if location}
			<div class="flex items-start gap-2">
				<Icon icon="mdi:map-marker-outline" class="mt-0.5 shrink-0 text-base text-[var(--arc-accent)]" />
				<LocationLink {location} showIcon={false} />
			</div>
		{/if}
		{#each schedule as entry}
			<div class="flex items-start gap-2">
				<Icon icon="mdi:clock-outline" class="mt-0.5 shrink-0 text-base text-[var(--arc-accent)]" />
				<span><b class="text-[var(--arc-ink)]">{entry.day}</b> {entry.time}</span>
			</div>
		{/each}
	</div>
	{#if socialLinks.length > 0}
		<div class="flex flex-wrap justify-center gap-2 border-t border-[var(--arc-line)] px-5 py-3">
			{#each socialLinks as social (social.url)}
				<a
					href={social.url}
					target="_blank"
					rel="noopener noreferrer"
					class="arc-icon-btn h-9 w-9"
					aria-label={socialLabel(social)}
					title={socialLabel(social)}
					style="color: {socialColor(social)}"
				>
					<Icon icon={socialIcon(social)} class="text-lg" />
				</a>
			{/each}
		</div>
	{/if}
</section>
