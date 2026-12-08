<script lang="ts">
	import Icon from "@iconify/svelte";
	import { emergencyLocation, phoneHref } from "$lib/safety";
	import { discordUrl } from "$lib/theme/content";
</script>

<section id="emergencies" class="arc-panel scroll-mt-24 border-l-4 border-l-red-500">
	<div class="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
		<div class="min-w-0">
			<div class="arc-label flex items-center gap-2 text-[12px] text-red-500">
				<Icon icon="mdi:alert-outline" class="text-base" />
				IN AN EMERGENCY
			</div>
			<p class="m-0 mt-2 text-[18px] font-bold text-[var(--arc-ink)]">Exit the building and call 911.</p>
			<p class="arc-body m-0 mt-1 text-[14px]">Tell them you are at the {emergencyLocation}.</p>
			<p class="arc-body m-0 mt-1 text-[14px]">
				Small emergencies: ping Adith or an officer on
				<a href={discordUrl} target="_blank" rel="noopener noreferrer" class="arc-link">Discord</a>.
			</p>
		</div>
		<div class="flex shrink-0 flex-col gap-2 sm:items-end">
			<a href="tel:911" class="arc-btn inline-flex items-center justify-center gap-2 !bg-red-600 !text-white hover:!bg-red-700">
				<Icon icon="mdi:phone" class="text-base" />
				CALL 911
			</a>
			<a href={phoneHref("703-993-2810")} class="arc-btn-ghost inline-flex items-center justify-center gap-2">
				<Icon icon="mdi:shield-outline" class="text-base" />
				MASON POLICE 703-993-2810
			</a>
		</div>
	</div>
</section>
