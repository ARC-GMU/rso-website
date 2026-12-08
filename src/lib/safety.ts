export type SafetyLink = { label: string; href: string };

export type SafetySection = {
	id: string;
	title: string;
	icon: string;
	rules: string[];
	links?: SafetyLink[];
};

export type SafetyContact = { label: string; phone: string; href: string };

export const emergencyLocation = "Mason Autonomy and Robotics Center (MARC), Fairfax campus";

export const labSections: SafetySection[] = [
	{
		id: "lab-rules",
		title: "Lab Rules",
		icon: "mdi:clipboard-check-outline",
		rules: [
			"Tools and parts stay in the lab. Don't take them home.",
			"Keep the lab door locked.",
			"Not sure? Ask an officer."
		]
	},
	{
		id: "batteries",
		title: "LiPo Batteries",
		icon: "mdi:battery-alert-variant-outline",
		rules: [
			"Don't charge LiPo batteries yourself.",
			"Give batteries to an officer to charge and store.",
			"Never leave LiPos charging unattended.",
			"Store batteries in LiPo safe bags or a fireproof container."
		]
	},
	{
		id: "soldering",
		title: "Soldering",
		icon: "mdi:soldering-iron",
		rules: [
			"Turn the fume vent on before soldering.",
			"Don't burn yourself. The iron is extremely hot.",
			"Always return the iron to its stand.",
			"Turn the iron off when you're done."
		]
	},
	{
		id: "clean",
		title: "Keeping MARC Clean",
		icon: "mdi:broom",
		rules: [
			"Clean up your workspace before you leave.",
			"Put tools and parts back where they belong.",
			"Don't leave food or wrappers in the lab. It attracts mice.",
			"Take your trash out with you."
		]
	},
	{
		id: "ppe",
		title: "Protective Equipment",
		icon: "mdi:safety-goggles",
		rules: [
			"Wear safety glasses when soldering, cutting, drilling, grinding or testing anything that spins.",
			"Closed toe shoes in the lab at all times.",
			"Tie back long hair and remove loose jewelry around moving parts.",
			"No loose sleeves or dangling cords near drills, saws or props."
		]
	},
	{
		id: "tools",
		title: "Tools and Machines",
		icon: "mdi:tools",
		rules: [
			"Only use a power tool after an officer shows you how.",
			"Clamp your work. Never hold a part in your hand while drilling or cutting.",
			"Unplug tools before changing bits or blades.",
			"Report broken or damaged tools. Don't use them.",
			"Remove props before working on a drone or motor on the bench.",
			"Keep hands clear of powered robots and arms. Know where the kill switch is."
		]
	},
	{
		id: "electrical",
		title: "Electrical",
		icon: "mdi:flash-alert-outline",
		rules: [
			"Power off and disconnect batteries before touching wiring.",
			"Check polarity before connecting power.",
			"Use a fuse or current limited bench supply when testing new circuits.",
			"Don't overload or daisy chain power strips.",
			"Keep drinks away from electronics and outlets.",
			"Insulate exposed wires and connectors."
		]
	},
	{
		id: "printers",
		title: "3D Printers and Lasers",
		icon: "mdi:printer-3d-nozzle-outline",
		rules: [
			"Never touch the nozzle or heated bed. They stay hot after a print.",
			"Get an officer's OK before leaving a long print running unattended.",
			"Keep resin printers ventilated and wear gloves with resin.",
			"Never look into a laser or point one at anyone."
		]
	},
	{
		id: "waste",
		title: "Chemicals and Waste",
		icon: "mdi:flask-outline",
		rules: [
			"Read the label or safety data sheet before using a chemical.",
			"Wash your hands after handling solder, flux or resin.",
			"Never pour chemicals down the drain.",
			"Dead or damaged LiPos never go in the trash. Tape the terminals and give them to an officer for disposal through EHS.",
			"Blades and sharp scraps go in a sharps or scrap container."
		],
		links: [{ label: "EHS Hazardous Waste", href: "https://ehs.gmu.edu/laboratory-and-research-safety-3/hazardous-waste/" }]
	},
	{
		id: "after-hours",
		title: "Working After Hours",
		icon: "mdi:weather-night",
		rules: [
			"Never work alone with power tools, high current, or live LiPos. Use a buddy.",
			"Tell someone where you are and when you will be done.",
			"Lock the door and turn off tools, irons and chargers before you leave."
		]
	},
	{
		id: "fire",
		title: "Fire Safety",
		icon: "mdi:fire-extinguisher",
		rules: [
			"Know where the nearest fire extinguisher, alarm pull station and exits are.",
			"A burning LiPo is hard to put out. Step back, and if it is not contained, leave and pull the alarm.",
			"Keep exits and walkways clear of boxes, cables and robots."
		]
	},
	{
		id: "injuries",
		title: "Injuries and Reporting",
		icon: "mdi:medical-bag",
		rules: [
			"Know where the first aid kit is.",
			"Report every injury, near miss, damaged battery or broken tool to an officer.",
			"For burns, run cool water over the burn for 10 minutes.",
			"For eye exposure, flush with water and get medical help."
		]
	}
];

export const droneRules: string[] = [
	"Get an officer's OK before every flight.",
	"Every drone must have a working kill switch. Test it before you fly.",
	"Never hand-catch a drone with spinning props. Disarm first.",
	"Fly only in the marked flight area or net.",
	"Everyone not flying stays behind the net or line.",
	"A puffed, damaged or hot battery stays out of the drone. Tell an officer.",
	"Crash or fire: disarm if safe, step back, and follow the emergency steps."
];

export const outdoorDroneRules: string[] = [
	"The Fairfax campus is inside the DC Flight Restricted Zone. Flights there need an FAA/TSA waiver. Check B4UFLY before any outdoor flight.",
	"Mason requires EHS approval before any flight on, from, or over university property. Each approval covers one flight session.",
	"Never fly over people, roads, parking lots or crowds.",
	"Keep the drone in sight and under 400 ft.",
	"Register any drone over 250 g with the FAA and label it.",
	"Don't fly in rain or high wind."
];

export const droneLinks: SafetyLink[] = [
	{ label: "TRUST Certificate (5 to 15 min)", href: "https://webforms.erau.edu/public/faa-trust/" },
	{ label: "Mason UAS Policy", href: "https://universitypolicy.gmu.edu/?p=1319" },
	{ label: "FAA DC Restricted Airspace", href: "https://www.faa.gov/uas/resources/community_engagement/no_drone_zone/dc/" },
	{ label: "B4UFLY", href: "https://www.faa.gov/uas/getting_started/b4ufly" },
	{ label: "FAA Drone Registration", href: "https://www.faa.gov/uas/getting_started/register_drone" },
	{ label: "Flying Drones Legally (ASRC Wiki)", href: "https://github.com/GMU-ASRC/.github/wiki/(Legally)-Flying-Drones" }
];

export const masonContacts: SafetyContact[] = [
	{ label: "Mason Police (non emergency)", phone: "703-993-2810", href: "https://police.gmu.edu/" },
	{ label: "Mason Police tip line", phone: "703-993-4111", href: "https://police.gmu.edu/" },
	{ label: "Environmental Health and Safety", phone: "703-993-8448", href: "https://ehs.gmu.edu/" },
	{ label: "Student Health Services (Fairfax)", phone: "703-993-2831", href: "https://shs.gmu.edu/locations/fairfax/" }
];

export const masonLinks: SafetyLink[] = [
	{ label: "Mason Alert", href: "https://alert.gmu.edu" },
	{ label: "Mason Emergency Contacts", href: "https://ehs.gmu.edu/program-areas/emergencymanagement/resources/" }
];

export function phoneHref(phone: string): string {
	return `tel:${phone.replace(/[^0-9]/g, "")}`;
}
