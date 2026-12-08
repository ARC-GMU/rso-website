<script lang="ts">
	import { eventDateParts } from "$lib/eventDates";

	let { date, large = false, muted = false }: { date: string; large?: boolean; muted?: boolean } = $props();

	let parts = $derived(eventDateParts(date));
</script>

<div
	class="flex shrink-0 flex-col items-center justify-center border text-center {large
		? 'h-24 w-24'
		: 'h-14 w-14'} {muted
		? 'border-[var(--arc-line)] bg-[var(--arc-surface)] text-[var(--arc-muted)]'
		: 'border-[var(--arc-accent)] bg-[var(--arc-accent)] text-[var(--arc-on-accent)]'}"
>
	<span class="font-bold tracking-[0.1em] {large ? 'text-[13px]' : 'text-[10px]'}">{parts.month}</span>
	<span class="leading-none font-bold {large ? 'text-[38px]' : 'text-[22px]'}">{parts.day}</span>
	<span class="font-bold tracking-[0.08em] opacity-80 {large ? 'text-[11px]' : 'text-[9px]'}">{parts.weekday}</span>
</div>
