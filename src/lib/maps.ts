const allowedMapHosts = ["google.com", "goo.gl", "maps.app.goo.gl", "g.co"];

function isMapUrl(value: string): boolean {
	try {
		const url = new URL(value);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		return allowedMapHosts.some((host) => url.hostname === host || url.hostname.endsWith(`.${host}`));
	} catch {
		return false;
	}
}

export function mapsLink(location: string | undefined, mapsUrl?: string): string {
	const custom = (mapsUrl ?? "").trim();
	if (custom && isMapUrl(custom)) return custom;

	const place = (location ?? "").trim();
	if (!place) return "";
	return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
}
