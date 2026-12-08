<script lang="ts">
	import { formatDuration } from "$lib/duration";
	import type { AttendanceStats } from "$lib/attendanceStats";

	let { stats }: { stats: AttendanceStats } = $props();

	let busiestMonth = $derived(Math.max(1, ...stats.monthly.map((month) => month.count)));

	let tiles = $derived([
		{ label: "MEETINGS", value: String(stats.meetings) },
		{ label: "TIME LOGGED", value: formatDuration(stats.minutes) },
		{ label: "WEEK STREAK", value: String(stats.currentStreak) },
		{ label: "BEST STREAK", value: String(stats.longestStreak) }
	]);

	function lastAttendedLabel(date: Date | null): string {
		if (!date) return "";
		return date.toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" });
	}
</script>

<div class="grid grid-cols-2 gap-[2px] border-2 border-[var(--arc-line)] bg-[var(--arc-line)] sm:grid-cols-4">
	{#each tiles as tile (tile.label)}
		<div class="bg-[var(--arc-surface)] px-4 py-4">
			<div class="text-[26px] leading-none font-bold text-[var(--arc-ink)]">{tile.value}</div>
			<div class="arc-label mt-2 text-[11px]">{tile.label}</div>
		</div>
	{/each}
</div>

<p class="arc-note m-0 mt-3 text-[13px]">
	{#if stats.currentStreak > 0}
		You have come to a meeting {stats.currentStreak} week{stats.currentStreak === 1 ? "" : "s"} in a row.
	{:else}
		Come to a meeting this week to start a streak.
	{/if}
	{#if stats.lastAttended}
		Last meeting: {lastAttendedLabel(stats.lastAttended)}.
	{/if}
</p>

<div class="mt-5">
	<div class="arc-label text-[11px]">LAST 6 MONTHS</div>
	<div class="mt-3 flex h-28 items-end gap-2" role="img" aria-label="Meetings attended per month">
		{#each stats.monthly as month (month.label)}
			<div class="flex h-full flex-1 flex-col items-center justify-end gap-1">
				<span class="text-[11px] font-bold text-[var(--arc-muted)]">{month.count || ""}</span>
				<div
					class="w-full max-w-[48px] bg-[var(--arc-accent)]"
					style="height: {(month.count / busiestMonth) * 100}%; min-height: {month.count ? '4px' : '0'}"
				></div>
				<span class="text-[11px] font-bold text-[var(--arc-muted-2)]">{month.label.toUpperCase()}</span>
			</div>
		{/each}
	</div>
</div>
