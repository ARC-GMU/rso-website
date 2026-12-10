const allowedMapHosts = ["google.com", "goo.gl", "maps.app.goo.gl", "g.co"];

const knownPlaces: { names: string[]; coordinates: string }[] = [
	{
		names: ["mason autonomy and robotics center", "marc"],
		coordinates: "38.8279988660211,-77.3049510238809"
	}
];

function knownPlaceCoordinates(place: string): string {
	const words = place.toLowerCase().split(/[^a-z]+/);
	const lowerPlace = place.toLowerCase();
	const match = knownPlaces.find((knownPlace) =>
		knownPlace.names.some((name) => (name.includes(" ") ? lowerPlace.includes(name) : words.includes(name)))
	);
	return match?.coordinates ?? "";
}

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
	const query = knownPlaceCoordinates(place) || place;
	return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
