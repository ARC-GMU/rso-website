<script lang="ts">
	import Icon from "@iconify/svelte";
	import { page } from "$app/state";
	import { downloadIcsFile, googleCalendarUrl, type CalendarEvent } from "$lib/calendar";

	let { event, url = "" }: { event: CalendarEvent; url?: string } = $props();

	let pageUrl = $derived(url ? new URL(url, page.url.origin).href : page.url.href);
</script>

<div class="flex flex-wrap gap-2">
	<a
		href={googleCalendarUrl(event, pageUrl)}
		target="_blank"
		rel="noopener noreferrer"
		class="arc-btn-small inline-flex items-center gap-2"
	>
		<Icon icon="mdi:google" class="text-base" />
		GOOGLE CALENDAR
	</a>
	<button
		type="button"
		class="arc-btn-small inline-flex cursor-pointer items-center gap-2"
		onclick={() => downloadIcsFile(event, pageUrl)}
	>
		<Icon icon="mdi:calendar-plus" class="text-base" />
		DOWNLOAD .ICS
	</button>
</div>
