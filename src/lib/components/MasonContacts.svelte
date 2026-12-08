<script lang="ts">
	import Icon from "@iconify/svelte";
	import SafetyLinks from "$lib/components/SafetyLinks.svelte";
	import { masonContacts, masonLinks, phoneHref } from "$lib/safety";
</script>

<div class="flex flex-col divide-y divide-[var(--arc-line-soft)]">
	{#each masonContacts as contact (contact.label)}
		<div class="flex flex-col gap-1 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
			<a href={contact.href} target="_blank" rel="noopener noreferrer" class="arc-link text-[14px] font-bold">{contact.label}</a>
			<a href={phoneHref(contact.phone)} class="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--arc-ink-2)] no-underline hover:text-[var(--arc-accent)]">
				<Icon icon="mdi:phone-outline" class="text-base text-[var(--arc-accent)]" />
				{contact.phone}
			</a>
		</div>
	{/each}
	<div class="flex flex-col gap-3 px-5 py-4 sm:px-6">
		<p class="arc-body m-0 text-[14px]">
			Students are enrolled in Mason Alert automatically. Sign in to add your phone number for emergency texts.
		</p>
		<SafetyLinks links={masonLinks} />
	</div>
</div>
