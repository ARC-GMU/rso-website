import { dev } from "$app/environment";

export const imageWidths = [256, 384, 640, 960, 1280, 1920];

const optimizedHosts = ["bucket.autonomousrobotics.club", "manage.autonomousrobotics.club"];
const imageQuality = 75;

function canOptimize(src: string): boolean {
	if (dev || !src) return false;
	if (src.startsWith("/") && !src.startsWith("//")) return !src.endsWith(".svg");
	try {
		return optimizedHosts.includes(new URL(src).hostname);
	} catch {
		return false;
	}
}

function closestWidth(width: number): number {
	return imageWidths.find((size) => size >= width) ?? imageWidths[imageWidths.length - 1];
}

export function optimizedImage(src: string, width: number): string {
	if (!canOptimize(src)) return src;
	const params = new URLSearchParams({ url: src, w: String(closestWidth(width)), q: String(imageQuality) });
	return `/_vercel/image?${params.toString()}`;
}

export function optimizedSrcset(src: string, maxWidth: number): string | undefined {
	if (!canOptimize(src)) return undefined;
	return imageWidths
		.filter((size) => size <= closestWidth(maxWidth))
		.map((size) => `${optimizedImage(src, size)} ${size}w`)
		.join(", ");
}
