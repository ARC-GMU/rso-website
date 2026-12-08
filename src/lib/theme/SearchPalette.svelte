<script lang="ts">
	import { tick } from "svelte";
	import Icon from "@iconify/svelte";
	import { goto } from "$app/navigation";
	import { searchEntries, type SearchEntry } from "$lib/search";
	import {
		closeSearchPalette,
		loadSearchIndex,
		openSearchPalette,
		quickLinks,
		searchKindIcons,
		searchPaletteOpen
	} from "$lib/searchPalette";

	const maxShown = 10;

	let query = $state("");
	let index = $state<SearchEntry[]>([]);
	let loadingIndex = $state(false);
	let activeIndex = $state(0);
	let inputElement: HTMLInputElement | undefined = $state();
	let listElement: HTMLUListElement | undefined = $state();

	let trimmedQuery = $derived(query.trim());
	let results = $derived<SearchEntry[]>(
		trimmedQuery ? searchEntries(index, trimmedQuery).slice(0, maxShown) : quickLinks
	);

	$effect(() => {
		if (!$searchPaletteOpen) return;
		prepare();
		document.body.style.overflow = "hidden";
		return () => {
			document.body.style.overflow = "";
		};
	});

	$effect(() => {
		trimmedQuery;
		activeIndex = 0;
	});

	async function prepare() {
		query = "";
		activeIndex = 0;
		await tick();
		inputElement?.focus();
		if (index.length === 0) {
			loadingIndex = true;
			index = await loadSearchIndex();
			loadingIndex = false;
		}
	}

	function isTyping(target: EventTarget | null): boolean {
		const element = target as HTMLElement | null;
		if (!element) return false;
		return ["INPUT", "TEXTAREA", "SELECT"].includes(element.tagName) || element.isContentEditable;
	}

	function handleGlobalKey(event: KeyboardEvent) {
		const isShortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
		if (isShortcut) {
			event.preventDefault();
			if ($searchPaletteOpen) closeSearchPalette();
			else openSearchPalette();
			return;
		}
		if (event.key === "/" && !$searchPaletteOpen && !isTyping(event.target)) {
			event.preventDefault();
			openSearchPalette();
		}
	}

	async function moveSelection(direction: number) {
		const count = results.length + (trimmedQuery ? 1 : 0);
		if (count === 0) return;
		activeIndex = (activeIndex + direction + count) % count;
		await tick();
		listElement?.querySelector(`[data-index="${activeIndex}"]`)?.scrollIntoView({ block: "nearest" });
	}

	async function openEntry(entry: SearchEntry) {
		closeSearchPalette();
		if (entry.external) {
			window.open(entry.href, "_blank", "noopener,noreferrer");
			return;
		}
		await goto(entry.href);
	}

	async function openAllResults() {
		closeSearchPalette();
		await goto(`/search?q=${encodeURIComponent(trimmedQuery)}`);
	}

	function handleInputKey(event: KeyboardEvent) {
		if (event.key === "ArrowDown") {
			event.preventDefault();
			moveSelection(1);
		} else if (event.key === "ArrowUp") {
			event.preventDefault();
			moveSelection(-1);
		} else if (event.key === "Enter") {
			event.preventDefault();
			const selected = results[activeIndex];
			if (selected) openEntry(selected);
			else if (trimmedQuery) openAllResults();
		} else if (event.key === "Escape") {
			event.preventDefault();
			closeSearchPalette();
		}
	}
</script>

<svelte:window onkeydown={handleGlobalKey} />

{#if $searchPaletteOpen}
	<div class="fixed inset-0 z-[60] flex items-start justify-center px-3 pt-[10vh] sm:px-6 sm:pt-[14vh]">
		<button
			type="button"
			class="absolute inset-0 h-full w-full cursor-default border-none bg-black/50"
			aria-label="Close search"
			onclick={closeSearchPalette}
		></button>

		<div
			class="relative flex max-h-[75vh] w-full max-w-[640px] flex-col border-2 border-[var(--arc-line)] bg-[var(--arc-surface)] shadow-2xl"
			role="dialog"
			aria-modal="true"
			aria-label="Search the site"
		>
			<div class="flex items-center gap-3 border-b-2 border-[var(--arc-line)] px-4">
				<Icon icon="mdi:magnify" class="shrink-0 text-2xl text-[var(--arc-accent)]" />
				<input
					bind:this={inputElement}
					bind:value={query}
					onkeydown={handleInputKey}
					type="text"
					role="combobox"
					aria-expanded="true"
					aria-controls="search-palette-results"
					aria-activedescendant="search-palette-option-{activeIndex}"
					placeholder="Search projects, events, posts, members..."
					autocomplete="off"
					spellcheck="false"
					class="min-w-0 flex-1 border-none bg-transparent px-0 py-4 text-[16px] font-medium text-[var(--arc-ink)] placeholder:text-[var(--arc-muted-2)] focus:ring-0 focus:outline-none"
				/>
				<kbd
					class="hidden shrink-0 border border-[var(--arc-line)] bg-[var(--arc-fill)] px-2 py-0.5 text-[11px] font-bold text-[var(--arc-muted)] sm:block"
				>
					ESC
				</kbd>
			</div>

			<div class="arc-label border-b border-[var(--arc-line-soft)] px-4 py-2 text-[11px]">
				{#if !trimmedQuery}
					JUMP TO
				{:else if loadingIndex}
					LOADING...
				{:else}
					{results.length} RESULT{results.length === 1 ? "" : "S"}
				{/if}
			</div>

			<ul
				bind:this={listElement}
				id="search-palette-results"
				role="listbox"
				class="m-0 min-h-0 flex-1 list-none overflow-y-auto p-0"
			>
				{#each results as result, position (`${result.kind}-${result.href}-${position}`)}
					<li
						id="search-palette-option-{position}"
						role="option"
						aria-selected={position === activeIndex}
						data-index={position}
					>
						<button
							type="button"
							class="flex w-full cursor-pointer items-center gap-3 border-0 border-l-2 px-4 py-3 text-left {position ===
							activeIndex
								? 'border-[var(--arc-accent)] bg-[var(--arc-fill)]'
								: 'border-transparent bg-transparent'}"
							onmouseenter={() => (activeIndex = position)}
							onclick={() => openEntry(result)}
						>
							<Icon
								icon={searchKindIcons[result.kind]}
								class="shrink-0 text-xl {position === activeIndex
									? 'text-[var(--arc-accent)]'
									: 'text-[var(--arc-muted)]'}"
							/>
							<span class="min-w-0 flex-1">
								<span class="block truncate text-[15px] font-bold text-[var(--arc-ink)]">{result.title}</span>
								{#if result.summary}
									<span class="block truncate text-[13px] text-[var(--arc-muted)]">{result.summary}</span>
								{/if}
							</span>
							<span class="arc-label shrink-0 text-[10px]">{result.kind.toUpperCase()}</span>
							{#if result.external}
								<Icon icon="mdi:open-in-new" class="shrink-0 text-sm text-[var(--arc-muted)]" />
							{/if}
						</button>
					</li>
				{/each}

				{#if trimmedQuery && !loadingIndex && results.length === 0}
					<li class="px-4 py-8 text-center text-[14px] text-[var(--arc-muted)]">
						Nothing matched "{trimmedQuery}".
					</li>
				{/if}

				{#if trimmedQuery}
					<li
						id="search-palette-option-{results.length}"
						role="option"
						aria-selected={activeIndex === results.length}
						data-index={results.length}
					>
						<button
							type="button"
							class="flex w-full cursor-pointer items-center gap-3 border-0 border-t border-l-2 border-t-[var(--arc-line-soft)] px-4 py-3 text-left text-[13px] font-bold tracking-[0.08em] text-[var(--arc-accent)] {activeIndex ===
							results.length
								? 'border-l-[var(--arc-accent)] bg-[var(--arc-fill)]'
								: 'border-l-transparent bg-transparent'}"
							onmouseenter={() => (activeIndex = results.length)}
							onclick={openAllResults}
						>
							<Icon icon="mdi:arrow-right" class="text-lg" />
							SEE ALL RESULTS FOR "{trimmedQuery.toUpperCase()}"
						</button>
					</li>
				{/if}
			</ul>

			<div
				class="hidden items-center gap-4 border-t border-[var(--arc-line-soft)] px-4 py-2 text-[11px] font-bold tracking-[0.08em] text-[var(--arc-muted-2)] sm:flex"
			>
				<span>&uarr; &darr; MOVE</span>
				<span>ENTER OPEN</span>
				<span>ESC CLOSE</span>
				<span class="ml-auto">CTRL K OR / TO SEARCH</span>
			</div>
		</div>
	</div>
{/if}
