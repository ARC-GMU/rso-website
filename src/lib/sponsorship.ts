import type { Sponsor } from "$lib/theme/content";

export type TierName = "Platinum" | "Gold" | "Silver" | "Bronze" | "Supporter";

export type SponsorTier = {
	name: TierName;
	price: string;
	bestFor: string;
	websiteRecognition: string;
	logoClass: string;
	swatchClass: string;
};

export const sponsorEmail = "arc.gmu.team@gmail.com";

export const sponsorEmailBody = [
	"Hello ARC team,",
	"",
	"We are interested in sponsoring the Autonomous Robotics Club.",
	"",
	"Organization:",
	"Tier of interest (Platinum, Gold, Silver, Bronze, Supporter, or custom):",
	"Questions:",
	""
].join("\n");

export const sponsorTiers: SponsorTier[] = [
	{
		name: "Platinum",
		price: "$5,000",
		bestFor: "Lead brand on robots and events, plus first access to members",
		websiteRecognition: "Top logo",
		logoClass: "h-24 sm:h-32 max-w-[320px]",
		swatchClass: "bg-[#e4e4e2] text-[#16211c]"
	},
	{
		name: "Gold",
		price: "$2,500",
		bestFor: "Recruiting engineers and showing off tech at live competitions",
		websiteRecognition: "Large logo",
		logoClass: "h-20 sm:h-24 max-w-[260px]",
		swatchClass: "bg-[#d4b13a] text-[#16211c]"
	},
	{
		name: "Silver",
		price: "$1,000",
		bestFor: "Steady visibility and a direct line to our members",
		websiteRecognition: "Medium logo",
		logoClass: "h-16 sm:h-20 max-w-[200px]",
		swatchClass: "bg-[#c2c2c2] text-[#16211c]"
	},
	{
		name: "Bronze",
		price: "$500",
		bestFor: "Smaller companies and local businesses supporting student engineers",
		websiteRecognition: "Small logo",
		logoClass: "h-12 sm:h-14 max-w-[160px]",
		swatchClass: "bg-[#cd7f32] text-[#16211c]"
	},
	{
		name: "Supporter",
		price: "$250",
		bestFor: "Alumni, individuals and small businesses",
		websiteRecognition: "Name and link",
		logoClass: "",
		swatchClass: "bg-[var(--arc-surface)] text-[var(--arc-ink)]"
	}
];

export type TierBenefit = { label: string; values: string[] };

export const tierBenefits: TierBenefit[] = [
	{ label: "Website sponsors page", values: ["Top logo", "Large logo", "Medium logo", "Small logo", "Name + link"] },
	{ label: "Logo on competition robots", values: ["Primary", "Yes", "", "", ""] },
	{ label: "Logo on team apparel", values: ["Yes", "Yes", "", "", ""] },
	{ label: "GitHub README", values: ["Yes", "Yes", "Yes", "Yes", ""] },
	{ label: "Social media credit", values: ["Yes", "Yes", "Yes", "Yes", "Yes"] },
	{ label: "Tech talk or workshop", values: ["Yes", "Yes", "Yes", "Yes", ""] },
	{ label: "Meeting table or info session", values: ["2", "1", "1", "", ""] },
	{ label: "Member resume book", values: ["Early", "Yes", "Yes", "", ""] },
	{ label: "Demo day invitation", values: ["Reserved", "Yes", "Yes", "Yes", "Yes"] },
	{ label: "Lab visit and robot demo", values: ["Private", "Group", "Group", "Group", ""] }
];

export const sponsorSteps = [
	"Pick a tier or propose a custom package",
	"We send a short agreement and invoice",
	"Share your logo and brand guidelines",
	"Your recognition goes live"
];

export const inKindOptions = [
	{ icon: "mdi:chip", title: "In-kind equipment", text: "Sensors, compute boards, batteries, motors, software licenses" },
	{ icon: "mdi:wrench-outline", title: "Fabrication and test space", text: "Machining, 3D printing, or a flight-test area" },
	{ icon: "mdi:presentation", title: "Expertise", text: "Tech talks, workshops, design reviews, mentoring" },
	{ icon: "mdi:airplane", title: "Competition travel", text: "Lodging, transport or registration for one event" },
	{ icon: "mdi:food-outline", title: "Meetings and events", text: "Food for a meeting, or a sponsored demo day" },
	{ icon: "mdi:tshirt-crew-outline", title: "Team apparel", text: "Shirts or jackets carrying your logo" }
];

export function tierHighlights(tierIndex: number): string[] {
	return tierBenefits
		.filter((benefit) => benefit.values[tierIndex])
		.map((benefit) => {
			const value = benefit.values[tierIndex];
			return value === "Yes" ? benefit.label : `${benefit.label}: ${value}`;
		});
}

export type SponsorGroup = { tier: SponsorTier | null; sponsors: Sponsor[] };

export function groupSponsorsByTier(sponsors: Sponsor[]): SponsorGroup[] {
	const groups: SponsorGroup[] = sponsorTiers.map((tier) => ({
		tier,
		sponsors: sponsors.filter((sponsor) => sponsor.tier?.toLowerCase() === tier.name.toLowerCase())
	}));
	const knownTiers = new Set(sponsorTiers.map((tier) => tier.name.toLowerCase()));
	const untiered = sponsors.filter((sponsor) => !knownTiers.has((sponsor.tier ?? "").toLowerCase()));
	groups.push({ tier: null, sponsors: untiered });
	return groups.filter((group) => group.sponsors.length > 0);
}
