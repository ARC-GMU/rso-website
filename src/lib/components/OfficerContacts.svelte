<script lang="ts">
	import { clubEmail, officerContacts } from "$lib/onboarding";
</script>

<ul class="m-0 grid list-none grid-cols-1 gap-px bg-[var(--arc-line-soft)] p-0 sm:grid-cols-2 lg:grid-cols-3">
	{#each officerContacts as contact (contact.name)}
		<li class="flex flex-col gap-1 bg-[var(--arc-surface)] px-4 py-4 sm:px-6">
			<div class="arc-label text-[11px] text-[var(--arc-muted)]">{contact.role.toUpperCase()}</div>
			<div class="text-[15px] font-bold text-[var(--arc-ink)]">{contact.name}</div>
			{#if contact.note}
				<span class="arc-tag arc-tag-accent self-start">{contact.note.toUpperCase()}</span>
			{/if}
		</li>
	{/each}
</ul>
<div class="border-t border-[var(--arc-line-soft)] px-4 py-4 text-[14px] text-[var(--arc-ink-2)] sm:px-6">
	Club email: <a href="mailto:{clubEmail}" class="arc-link normal-case">{clubEmail}</a>
</div>
