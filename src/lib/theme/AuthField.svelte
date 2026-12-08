<script lang="ts">
	import Icon from "@iconify/svelte";
	import type { HTMLInputAttributes } from "svelte/elements";

	let {
		label,
		icon,
		value = $bindable(""),
		type = "text",
		autocomplete = undefined,
		placeholder = "",
		hint = "",
		minlength = undefined
	}: {
		label: string;
		icon: string;
		value: string;
		type?: "text" | "email" | "password";
		autocomplete?: HTMLInputAttributes["autocomplete"];
		placeholder?: string;
		hint?: string;
		minlength?: number;
	} = $props();

	const fieldId = $props.id();

	let revealed = $state(false);
	let isPassword = $derived(type === "password");
	let inputType = $derived(isPassword && revealed ? "text" : type);
</script>

<div class="flex flex-col gap-2">
	<label for={fieldId} class="arc-label text-[11px]">{label}</label>
	<div
		class="flex items-center border border-[var(--arc-line)] bg-[var(--arc-fill)] focus-within:border-[var(--arc-accent)]"
	>
		<Icon icon={icon} class="ml-3 shrink-0 text-lg text-[var(--arc-muted)]" />
		<input
			id={fieldId}
			type={inputType}
			bind:value
			{autocomplete}
			{placeholder}
			{minlength}
			required
			class="min-w-0 flex-1 border-none bg-transparent px-3 py-3 text-[15px] font-medium text-[var(--arc-ink)] placeholder:text-[var(--arc-muted-2)] focus:ring-0 focus:outline-none"
		/>
		{#if isPassword}
			<button
				type="button"
				class="mr-1 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border-none bg-transparent text-[var(--arc-muted)] hover:text-[var(--arc-accent)]"
				aria-label={revealed ? "Hide password" : "Show password"}
				onclick={() => (revealed = !revealed)}
			>
				<Icon icon={revealed ? "mdi:eye-off-outline" : "mdi:eye-outline"} class="text-lg" />
			</button>
		{/if}
	</div>
	{#if hint}
		<span class="text-[12px] text-[var(--arc-muted-2)]">{hint}</span>
	{/if}
</div>
