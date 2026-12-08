<script lang="ts">
	import { optimizedImage } from "$lib/image";
	import Icon from "@iconify/svelte";
	import type { Project } from "$lib/theme/content";

	let { project }: { project: Project } = $props();

	let isExternal = $derived(Boolean(project.external && project.externalUrl));
	let href = $derived(isExternal ? project.externalUrl : `/projects/${project.slug || project.id}`);

	function stripHtml(html: string): string {
		return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
	}
</script>

<div class="flex w-full min-w-0 flex-col border border-[var(--arc-line)] bg-[var(--arc-fill)]">
	<div class="relative">
		{#if project.images && project.images.length > 0}
			<img
				src={optimizedImage(project.images[0], 640)}
				alt={project.name}
				class="h-44 w-full border-b border-[var(--arc-line)] object-cover"
				loading="lazy"
				decoding="async"
				width="400"
				height="176"
			/>
		{:else}
			<div
				class="flex h-44 w-full items-center justify-center border-b border-[var(--arc-line)] bg-[var(--arc-surface)]"
			>
				<Icon icon="mdi:image-outline" class="h-12 w-12 text-[var(--arc-line)]" />
			</div>
		{/if}
		<div class="absolute top-3 left-3 flex flex-wrap gap-2">
			{#if project.competition}
				<span class="arc-tag-accent">
					<Icon icon="mdi:trophy-outline" class="text-sm" />
					COMPETITION
				</span>
			{/if}
			{#if project.lookingForMembers && project.status !== "completed"}
				<span class="arc-tag-accent">
					<Icon icon="mdi:account-plus-outline" class="text-sm" />
					LOOKING FOR MEMBERS
				</span>
			{/if}
			{#if project.status === "completed"}
				<span class="arc-tag">PAST</span>
			{/if}
		</div>
	</div>
	<div class="flex flex-1 flex-col gap-2 p-5">
		<div class="arc-h3 text-lg text-[var(--arc-ink)]">{project.name}</div>
		{#if project.subTeams && project.subTeams.length > 0}
			<div class="arc-label text-[11px] text-[var(--arc-muted-2)]">
				{project.subTeams.map((team) => team.name).join(" / ").toUpperCase()}
			</div>
		{/if}
		{#if project.description}
			<p class="arc-note line-clamp-3 flex-1">{stripHtml(project.description)}</p>
		{:else}
			<div class="flex-1"></div>
		{/if}
		<a
			{href}
			target={isExternal ? "_blank" : undefined}
			rel={isExternal ? "noopener noreferrer" : undefined}
			class="arc-btn mt-3 w-full text-center"
		>
			{isExternal ? "VISIT PROJECT" : "VIEW DETAILS"}
		</a>
	</div>
</div>
