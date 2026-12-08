<script lang="ts">
	import Icon from "@iconify/svelte";
	import { sponsorEmail, sponsorEmailBody } from "$lib/sponsorship";

	const resetDelayMs = 2000;

	const mailtoLink = `mailto:${sponsorEmail}?subject=${encodeURIComponent(
		"ARC Sponsorship Inquiry"
	)}&body=${encodeURIComponent(sponsorEmailBody)}`;

	let copied = $state(false);

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(sponsorEmail);
		} catch {
			window.prompt("Copy this email:", sponsorEmail);
			return;
		}
		copied = true;
		setTimeout(() => (copied = false), resetDelayMs);
	}
</script>

<section class="arc-panel flex flex-col">
	<div class="arc-panel-head">
		<h2 class="arc-h2">GET IN TOUCH</h2>
	</div>
	<div class="flex flex-1 flex-col gap-4 p-5">
		<p class="arc-note m-0 text-[14px]">Tell us what you are interested in and we will reply with next steps.</p>
		<div class="flex items-center gap-2 border border-[var(--arc-line)] bg-[var(--arc-fill)] py-1 pr-1 pl-3">
			<Icon icon="mdi:email-outline" class="shrink-0 text-lg text-[var(--arc-accent)]" />
			<a href={mailtoLink} class="min-w-0 flex-1 truncate text-[14px] font-bold text-[var(--arc-ink)] no-underline hover:text-[var(--arc-accent)]">
				{sponsorEmail}
			</a>
			<button
				type="button"
				class="arc-icon-btn h-8 w-8"
				aria-label="Copy email address"
				title={copied ? "Copied" : "Copy email"}
				onclick={copyEmail}
			>
				<Icon icon={copied ? "mdi:check" : "mdi:content-copy"} class="text-sm" />
			</button>
		</div>
		<a href={mailtoLink} class="arc-btn mt-auto inline-flex items-center justify-center gap-2">
			<Icon icon="mdi:send-outline" class="text-lg" />
			BECOME A SPONSOR
		</a>
	</div>
</section>
