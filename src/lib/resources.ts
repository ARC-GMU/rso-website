import { apiRoot } from "$lib/theme/content";
import { buildResourceTree, type ResourceFolder, type ResourceItem } from "$lib/resourceTree";

const fallbackLinkFolder = "Links";
const fallbackFileFolder = "Files";

function formatBytes(bytes: number): string {
	if (bytes < 1024) return `${bytes} B`;
	if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
	return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function fileExtension(name: string): string {
	return name.includes(".") ? (name.split(".").pop() ?? "").toUpperCase() : "";
}

function linkItems(links: any[]): ResourceItem[] {
	return links.map((link, index) => ({
		id: `link-${link.id ?? index}`,
		kind: "link",
		title: link.title ?? "",
		description: link.description ?? "",
		href: link.url ?? "",
		size: "",
		extension: "",
		folderPath: (link.category ?? "").trim() || fallbackLinkFolder
	}));
}

function fileItems(media: any[]): ResourceItem[] {
	return media
		.filter((item) => item.category === "resource")
		.map((item) => {
			const extension = fileExtension(item.originalName ?? "");
			return {
				id: `file-${item.id ?? item.filename}`,
				kind: "file",
				title: (item.originalName ?? "").replace(/\.[^/.]+$/, "").replace(/[-_]/g, " "),
				description: extension ? `${extension} file` : "",
				href: item.url,
				size: formatBytes(item.size || 0),
				extension,
				folderPath: (item.folder ?? "").trim() || fallbackFileFolder
			};
		});
}

export async function loadResourceTree(fetcher: typeof fetch): Promise<ResourceFolder> {
	try {
		const [mediaRes, linksRes] = await Promise.all([
			fetcher(`${apiRoot}/public/media`),
			fetcher(`${apiRoot}/public/links`)
		]);

		const media = mediaRes.ok ? ((await mediaRes.json()).media ?? []) : [];
		const links = linksRes.ok ? await linksRes.json() : [];

		return buildResourceTree([...linkItems(Array.isArray(links) ? links : []), ...fileItems(media)]);
	} catch (error) {
		console.error("Error fetching resources:", error);
		return buildResourceTree([]);
	}
}
