<script lang="ts" module>
	export type Crumb = { label: string; href?: string };
</script>

<script lang="ts">
	let { crumbs }: { crumbs: Crumb[] } = $props();
</script>

<nav aria-label="Breadcrumb" class="arc-label">
	<ol class="m-0 flex list-none flex-wrap items-center gap-y-1 p-0">
		<li class="flex items-center">
			<a href="/" class="text-[var(--arc-muted)] no-underline hover:text-[var(--arc-accent)]">HOME</a>
		</li>
		{#each crumbs as crumb, index}
			<li class="flex min-w-0 items-center">
				<span class="mx-2 text-[var(--arc-faint)]">/</span>
				{#if crumb.href && index < crumbs.length - 1}
					<a
						href={crumb.href}
						class="text-[var(--arc-muted)] no-underline hover:text-[var(--arc-accent)]"
					>
						{crumb.label.toUpperCase()}
					</a>
				{:else}
					<span aria-current="page" class="break-all">{crumb.label.toUpperCase()}</span>
				{/if}
			</li>
		{/each}
	</ol>
</nav>
