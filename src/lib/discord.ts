import { discordUrl } from "$lib/theme/content";

const inviteCode = discordUrl.split("/").pop() ?? "";

export async function fetchDiscordMemberCount(fetcher: typeof fetch): Promise<number> {
	if (!inviteCode) return 0;
	try {
		const res = await fetcher(`https://discord.com/api/v10/invites/${inviteCode}?with_counts=true`);
		if (!res.ok) return 0;
		const data = await res.json();
		return Number(data?.approximate_member_count ?? 0);
	} catch (error) {
		console.error("Error fetching Discord member count:", error);
		return 0;
	}
}
