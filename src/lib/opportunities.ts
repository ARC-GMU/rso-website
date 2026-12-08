import { discordUrl, type Project } from "$lib/theme/content";

export type OpportunityCategory = "club" | "competitions" | "careers" | "research" | "learning";

export type Opportunity = {
	title: string;
	category: OpportunityCategory;
	organization: string;
	summary: string;
	href: string;
	external: boolean;
	timing: string;
	tags?: string[];
};

export const opportunityCategories: { id: OpportunityCategory; title: string; icon: string; description: string }[] = [
	{ id: "club", title: "Inside ARC", icon: "mdi:robot-outline", description: "Join a project, lead a team, or help with outreach." },
	{ id: "competitions", title: "Competitions", icon: "mdi:trophy-outline", description: "Put your builds up against other schools." },
	{ id: "careers", title: "Careers", icon: "mdi:briefcase-outline", description: "Internships and jobs from our sponsors." },
	{ id: "research", title: "Research", icon: "mdi:flask-outline", description: "Faculty research and paid summer programs." },
	{ id: "learning", title: "Learning", icon: "mdi:school-outline", description: "Workshops and resources to level up." }
];

export type ClubBenefit = { icon: string; title: string; text: string };

export const clubBenefits: ClubBenefit[] = [
	{ icon: "mdi:earth", title: "Real Projects", text: "Work on different projects that solve real life problems." },
	{ icon: "mdi:account-group-outline", title: "Multidisciplinary Teams", text: "Build alongside mechanical, electrical and software engineers." },
	{ icon: "mdi:handshake-outline", title: "Industry Connections", text: "Connect with people working in the industry." },
	{ icon: "mdi:bullhorn-outline", title: "Get Your Work Seen", text: "Projects are published on LinkedIn and YouTube." },
	{ icon: "mdi:flask-outline", title: "Research Labs", text: "The opportunity to join partnered research labs." }
];

export const projectProposalUrl = "https://forms.gle/Z3ULvDuPQg454DPv7";

export const projectProposalRequirements = [
	"Materials you will need",
	"How long the project will last",
	"How much funding you will need",
	"At least 4 interested members",
	"Project milestones",
	"Project end goal"
];

export const opportunities: Opportunity[] = [
	{
		title: "Join a Sub Team",
		category: "club",
		organization: "ARC",
		summary: "Pick a sub team that matches what you want to learn and start building with them.",
		href: "/subteams",
		external: false,
		timing: "Anytime",
		tags: ["New Members"]
	},
	{
		title: "Propose a Project",
		category: "club",
		organization: "ARC",
		summary: "Have an idea? Pitch it to the club. Funded projects get materials and a team.",
		href: projectProposalUrl,
		external: true,
		timing: "Anytime",
		tags: ["Funding"]
	},
	{
		title: "Officer and Lead Roles",
		category: "club",
		organization: "ARC",
		summary: "Help run the club, lead a sub team, or manage a project. Ask an officer about open roles.",
		href: discordUrl,
		external: true,
		timing: "Each semester"
	},
	{
		title: "Outreach Volunteering",
		category: "club",
		organization: "ARC",
		summary: "Show off robots at school visits, demo days and campus events.",
		href: "/events",
		external: false,
		timing: "Throughout the year",
		tags: ["Everyone"]
	},
	{
		title: "Raytheon Autonomous Vehicle Competition",
		category: "competitions",
		organization: "RTX",
		summary: "Build an autonomous vehicle and compete against other universities. ARC took 1st place in 2024 and 2026.",
		href: "/about/ravc",
		external: false,
		timing: "Team forms each year",
		tags: ["Drones", "Autonomy"]
	},
	{
		title: "NASA Deep Space Autonomous Robotics Challenge",
		category: "competitions",
		organization: "NASA",
		summary:
			"Build software for multi-agent robots that prepare surface infrastructure on the Moon or Mars. Teams compete for a share of up to $5 million in prizes.",
		href: "/projects/ndsarc",
		external: false,
		timing: "2026",
		tags: ["Multi-Agent", "Simulation", "Space"]
	},
	{
		title: "HackOverflow",
		category: "competitions",
		organization: "George Mason",
		summary: "Mason's hardware focused hackathon for all engineering disciplines. Build hands-on projects with real impact.",
		href: "https://hackoverflow.org/",
		external: true,
		timing: "Yearly",
		tags: ["Hackathon", "Hardware"]
	},
	{
		title: "PatriotHacks",
		category: "competitions",
		organization: "George Mason",
		summary: "Mason's free, student run hackathon. Open to all majors.",
		href: "https://mason360.gmu.edu/PatriotHacks/",
		external: true,
		timing: "Yearly",
		tags: ["Hackathon"]
	},
	{
		title: "Sponsor Internships",
		category: "careers",
		organization: "ARC Sponsors",
		summary: "Our sponsors recruit from the club. Keep your member profile and projects up to date.",
		href: "/partners",
		external: false,
		timing: "Rolling"
	},
	{
		title: "Research Assistant Positions",
		category: "careers",
		organization: "Partnered Research Labs",
		summary: "Work as a research assistant in one of our partnered labs. Ask an officer about open spots.",
		href: discordUrl,
		external: true,
		timing: "Rolling",
		tags: ["Research"]
	},
	{
		title: "Undergraduate Research Scholars Program",
		category: "research",
		organization: "Mason OSCAR",
		summary: "Funding for a semester of research with a faculty mentor.",
		href: "https://oscar.gmu.edu/funding/undergraduate-research-scholars-program",
		external: true,
		timing: "Each semester",
		tags: ["Funded"]
	},
	{
		title: "NSF REU Programs",
		category: "research",
		organization: "National Science Foundation",
		summary: "Paid summer research programs at universities across the country.",
		href: "https://www.nsf.gov/funding/initiatives/reu/students",
		external: true,
		timing: "Summer",
		tags: ["Paid"]
	},
	{
		title: "Robotics Institute Summer Scholars (RISS)",
		category: "research",
		organization: "Carnegie Mellon",
		summary: "An 11 week, in person robotics research program in Pittsburgh with funding for every scholar.",
		href: "https://riss.ri.cmu.edu/",
		external: true,
		timing: "Summer, apply by January",
		tags: ["Robotics", "Funded"]
	},
	{
		title: "NASA OSTEM Internships",
		category: "research",
		organization: "NASA",
		summary: "10 week, project based summer internships at NASA centers. Most interns receive a stipend. U.S. citizens only.",
		href: "https://intern.nasa.gov",
		external: true,
		timing: "Summer, apply by March",
		tags: ["Space", "Paid"]
	},
	{
		title: "Science Undergraduate Laboratory Internships (SULI)",
		category: "research",
		organization: "U.S. Department of Energy",
		summary: "Paid 10 week research internships at DOE national laboratories.",
		href: "https://science.osti.gov/wdts/suli",
		external: true,
		timing: "Summer, apply by January",
		tags: ["National Labs", "Paid"]
	},
	{
		title: "NIST Summer Undergraduate Research Fellowship (SURF)",
		category: "research",
		organization: "NIST",
		summary: "Summer research with NIST scientists in Gaithersburg, MD or Boulder, CO. Apply through USAJobs.",
		href: "https://www.nist.gov/surf",
		external: true,
		timing: "Summer, apply by January",
		tags: ["Paid"]
	},
	{
		title: "Summer Team Impact Projects",
		category: "research",
		organization: "George Mason",
		summary: "Work on a funded summer team project led by Mason faculty. Positions are posted on Handshake.",
		href: "https://go.gmu.edu/stip",
		external: true,
		timing: "Summer, posted in spring",
		tags: ["Team", "Funded"]
	},
	{
		title: "Club Resources",
		category: "learning",
		organization: "ARC",
		summary: "Guides, docs and files the club has collected.",
		href: "/resources",
		external: false,
		timing: "Anytime"
	},
	{
		title: "Club Workshops",
		category: "learning",
		organization: "ARC",
		summary: "Arduino, Raspberry Pi, CAD, KiCad and PCB design, Python, C++, and AI and Robotics.",
		href: "/events",
		external: false,
		timing: "During the semester",
		tags: ["Hardware", "Mechanical", "Electrical", "Software"]
	},
];

export function recruitingProjectOpportunities(projects: Project[]): Opportunity[] {
	return projects
		.filter((project) => project.lookingForMembers && project.status !== "completed")
		.map((project) => ({
			title: project.name,
			category: "club",
			organization: "ARC Project",
			summary: project.description,
			href: project.slug ? `/projects/${project.slug}` : "/projects",
			external: false,
			timing: "Looking for members",
			tags: [...(project.competition ? ["Competition"] : []), ...(project.subTeams ?? []).map((team) => team.name)]
		}));
}
