import { writable } from "svelte/store";
import { buildSearchIndex, type SearchEntry, type SearchKind } from "$lib/search";

export const searchPaletteOpen = writable(false);

export function openSearchPalette() {
	searchPaletteOpen.set(true);
}

export function closeSearchPalette() {
	searchPaletteOpen.set(false);
}

let indexRequest: Promise<SearchEntry[]> | null = null;

export function loadSearchIndex(): Promise<SearchEntry[]> {
	if (!indexRequest) {
		indexRequest = buildSearchIndex(fetch).catch((error) => {
			console.error("Error building search index:", error);
			indexRequest = null;
			return [];
		});
	}
	return indexRequest;
}

export const searchKindIcons: Record<SearchKind, string> = {
	Project: "mdi:folder-outline",
	Event: "mdi:calendar-outline",
	Post: "mdi:text-box-outline",
	Resource: "mdi:book-open-outline",
	Member: "mdi:account-outline",
	"Sub Team": "mdi:account-multiple-outline",
	Page: "mdi:file-document-outline"
};

export const quickLinks: SearchEntry[] = [
	{ kind: "Page", title: "Projects", summary: "What our teams are building", href: "/projects", external: false, keywords: "" },
	{ kind: "Page", title: "Events", summary: "Meetings and upcoming events", href: "/events", external: false, keywords: "" },
	{ kind: "Page", title: "Team", summary: "Officers and members", href: "/team", external: false, keywords: "" },
	{ kind: "Page", title: "Activity", summary: "Blog posts and project updates", href: "/activity", external: false, keywords: "" },
	{ kind: "Page", title: "FAQ", summary: "How to join and get involved", href: "/faq", external: false, keywords: "" },
	{ kind: "Page", title: "Opportunities", summary: "Projects, internships and research", href: "/opportunities", external: false, keywords: "" },
	{ kind: "Page", title: "Lab Safety", summary: "Lab rules and emergencies", href: "/safety", external: false, keywords: "" },
	{ kind: "Page", title: "Partners and Sponsors", summary: "Our supporters and sponsorship tiers", href: "/partners", external: false, keywords: "" }
];
