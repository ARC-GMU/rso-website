export type ResourceItem = {
	id: string;
	kind: "link" | "file";
	title: string;
	description: string;
	href: string;
	size: string;
	extension: string;
	folderPath: string;
};

export type ResourceFolder = {
	name: string;
	path: string;
	slug: string;
	folders: ResourceFolder[];
	items: ResourceItem[];
	total: number;
};

export function folderSlug(path: string): string {
	return path
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9/]+/g, "-")
		.replace(/\//g, "--")
		.replace(/^-+|-+$/g, "");
}

function splitPath(path: string): string[] {
	return path
		.split("/")
		.map((part) => part.trim())
		.filter(Boolean);
}

function emptyFolder(name: string, path: string): ResourceFolder {
	return { name, path, slug: folderSlug(path), folders: [], items: [], total: 0 };
}

function finish(folder: ResourceFolder): number {
	folder.folders.sort((a, b) => a.name.localeCompare(b.name));
	folder.items.sort((a, b) => a.title.localeCompare(b.title));
	folder.total = folder.items.length + folder.folders.reduce((sum, child) => sum + finish(child), 0);
	return folder.total;
}

export function buildResourceTree(items: ResourceItem[]): ResourceFolder {
	const root = emptyFolder("", "");

	for (const item of items) {
		let folder = root;
		const parts = splitPath(item.folderPath);
		parts.forEach((part, index) => {
			let child = folder.folders.find((entry) => entry.name.toLowerCase() === part.toLowerCase());
			if (!child) {
				child = emptyFolder(part, parts.slice(0, index + 1).join("/"));
				folder.folders.push(child);
			}
			folder = child;
		});
		folder.items.push(item);
	}

	finish(root);
	return root;
}

export function flattenItems(folder: ResourceFolder): ResourceItem[] {
	return [...folder.items, ...folder.folders.flatMap(flattenItems)];
}

export function allFolderSlugs(folder: ResourceFolder): string[] {
	return folder.folders.flatMap((child) => [child.slug, ...allFolderSlugs(child)]);
}

export function folderTrail(folder: ResourceFolder, slug: string): string[] {
	for (const child of folder.folders) {
		if (child.slug === slug) return [child.slug];
		const trail = folderTrail(child, slug);
		if (trail.length > 0) return [child.slug, ...trail];
	}
	return [];
}

export function filterTree(folder: ResourceFolder, query: string): ResourceFolder {
	const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
	if (terms.length === 0) return folder;

	const matches = (item: ResourceItem) => {
		const text = `${item.title} ${item.description} ${item.folderPath}`.toLowerCase();
		return terms.every((term) => text.includes(term));
	};

	const prune = (current: ResourceFolder): ResourceFolder => {
		const folders = current.folders.map(prune).filter((child) => child.total > 0);
		const items = current.items.filter(matches);
		return { ...current, folders, items, total: items.length + folders.reduce((sum, child) => sum + child.total, 0) };
	};

	return prune(folder);
}

export function itemIcon(item: ResourceItem): string {
	if (item.kind === "link") return "mdi:link-variant";
	if (item.extension === "PDF") return "mdi:file-pdf-box";
	if (["PNG", "JPG", "JPEG", "GIF", "WEBP", "SVG"].includes(item.extension)) return "mdi:file-image-outline";
	if (["ZIP", "TAR", "GZ", "7Z"].includes(item.extension)) return "mdi:folder-zip-outline";
	if (["PY", "CPP", "C", "JS", "TS", "JSON", "YAML", "YML"].includes(item.extension)) return "mdi:file-code-outline";
	return "mdi:file-outline";
}
