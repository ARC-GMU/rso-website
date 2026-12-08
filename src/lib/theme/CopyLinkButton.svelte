<script lang="ts">
	import Icon from "@iconify/svelte";

	let {
		label = "COPY LINK",
		shareTitle = ""
	}: { label?: string; shareTitle?: string } = $props();

	const resetDelayMs = 2000;

	let copied = $state(false);

	async function tryNativeShare(url: string): Promise<boolean> {
		if (!shareTitle || typeof navigator.share !== "function") return false;
		try {
			await navigator.share({ title: shareTitle, url });
			return true;
		} catch (error) {
			return error instanceof DOMException && error.name === "AbortError";
		}
	}

	async function copyLink() {
		const url = window.location.href;
		if (await tryNativeShare(url)) return;
		try {
			await navigator.clipboard.writeText(url);
		} catch {
			window.prompt("Copy this link:", url);
			return;
		}
		copied = true;
		setTimeout(() => (copied = false), resetDelayMs);
	}
</script>

<button
	type="button"
	class="arc-btn-small inline-flex h-10 cursor-pointer items-center gap-2 py-0"
	onclick={copyLink}
	aria-live="polite"
>
	<Icon icon={copied ? "mdi:check" : shareTitle ? "mdi:share-variant-outline" : "mdi:link-variant"} class="text-base" />
	{copied ? "LINK COPIED" : label}
</button>
