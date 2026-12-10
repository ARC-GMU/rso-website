import { discordUrl } from "$lib/theme/content";
import type { FAQ } from "$lib/faq";

export type InfoItem = { icon: string; title: string; text: string };

export type LinkItem = { label: string; href: string; external: boolean };

export type LearningStep = { area: string; text: string; link?: LinkItem };

export type Workspace = { name: string; place: string; mapQuery: string; text: string; access: string };

export type Contact = { role: string; name: string; note?: string };

export const clubHistory =
	"ARC grew out of Mason's Raytheon Autonomous Vehicle Competition team and rebranded as a club so more students could get involved in robotics all year round.";

export const clubFacts: InfoItem[] = [
	{ icon: "mdi:school-outline", title: "All majors welcome", text: "You do not have to be an engineering major." },
	{ icon: "mdi:account-multiple-plus-outline", title: "Open to non-Mason students", text: "Non-Mason students are welcome in club activities." },
	{ icon: "mdi:cash-off", title: "No dues", text: "ARC does not require dues to join or participate." },
	{ icon: "mdi:lightbulb-on-outline", title: "No experience required", text: "Come to a meeting, pick a project, and start building." }
];

export const clubRules: InfoItem[] = [
	{ icon: "mdi:handshake-outline", title: "Be civil", text: "Treat all members with respect. Harassment, discrimination, hate speech, personal attacks and excessive toxicity will not be tolerated." },
	{ icon: "mdi:pound", title: "Use the right channel", text: "Keep discussions and comments in the correct Discord channel when possible." },
	{ icon: "mdi:bullhorn-variant-outline", title: "No self promotion or spam", text: "Message an officer if you would like to promote something related to the club." },
	{ icon: "mdi:card-account-details-outline", title: "Keep names recognizable", text: "Set your server nickname to your first name so teammates and officers know who you are." },
	{ icon: "mdi:gavel", title: "Follow university guidelines", text: "The server is affiliated with the university. Everything must comply with GMU's Student Code of Conduct." }
];

export const learningPath: LearningStep[] = [
	{
		area: "Programming basics",
		text: "Harvard CS50's Introduction to Programming with Python. Free, about 11 hours.",
		link: { label: "CS50 PYTHON", href: "https://cs50.harvard.edu/python/", external: true }
	},
	{
		area: "Electronics and microcontrollers",
		text: "Install the Arduino IDE and come to an Arduino or Raspberry Pi for Beginners workshop.",
		link: { label: "ARDUINO IDE", href: "https://www.arduino.cc/en/software", external: true }
	},
	{
		area: "CAD and mechanical design",
		text: "Get a free Autodesk Fusion educational license. We use Fusion for CAD across all projects and workshops.",
		link: { label: "FUSION LICENSE", href: "https://www.autodesk.com/education/edu-software/overview#FSN", external: true }
	},
	{
		area: "Robot software",
		text: "Learn the ROS 2 framework. Our setup guides and Docker workspace are on GitHub.",
		link: { label: "ROS 2 WORKSPACE", href: "https://github.com/ARC-GMU/docker-ros2-workspace", external: true }
	},
	{
		area: "Drones",
		text: "MAVLink is a lightweight messaging protocol for communicating with drones.",
		link: { label: "MAVLINK", href: "https://mavlink.io/en/", external: true }
	}
];

export const workshopTopics: InfoItem[] = [
	{ icon: "mdi:chip", title: "Hardware", text: "Arduino for Beginners, Raspberry Pi for Beginners" },
	{ icon: "mdi:cube-outline", title: "Mechanical", text: "CAD for Beginners" },
	{ icon: "mdi:expansion-card", title: "Electrical", text: "KiCad and PCB Design" },
	{ icon: "mdi:code-braces", title: "Software", text: "Intro to Python, Intro to C++, AI and Robotics, MAVLink, ROS 2" }
];

export const workspaces: Workspace[] = [
	{
		name: "Mason Innovation Exchange (MIX)",
		place: "Fairfax campus",
		mapQuery: "Mason Innovation Exchange, Fairfax, VA",
		text: "Mason's maker space.",
		access: "Open to anyone, no card access needed."
	},
	{
		name: "Mason Autonomy and Robotics Center (MARC)",
		place: "Research Hall",
		mapQuery: "Mason Autonomy and Robotics Center",
		text: "An aviary used for research and workshops, with 3D printers and soldering stations.",
		access: "Restricted. Members work here during Maker Meetings with an officer."
	},
	{
		name: "CREATE Lab",
		place: "FUSE building, Mason Square, Arlington",
		mapQuery: "FUSE at Mason Square, Arlington, VA",
		text: "Aviary and makerspace with 3D printers, soldering stations, tools and a mocap tracking system.",
		access: "Restricted to research assistants."
	}
];

export const communicationChannels: InfoItem[] = [
	{ icon: "mdi:discord", title: "Discord", text: "Our main hub. Announcements, questions, and a channel for each project team." },
	{ icon: "mdi:account-plus-outline", title: "Mason360", text: "Join the club and RSVP for each General Meeting." },
	{ icon: "mdi:web", title: "Club website", text: "Projects, teams, events, resources, forms and attendance." },
	{ icon: "mdi:share-variant-outline", title: "Social media", text: "Follow @arc.gmu on Instagram, ARC on LinkedIn, and @arc-av on YouTube." }
];

export const officerContacts: Contact[] = [
	{ role: "President", name: "Meah Chambers" },
	{ role: "Vice President", name: "Luis Anchundia" },
	{ role: "Secretary", name: "Gagan \"Adith\" Manjunatha", note: "Primary point of contact" },
	{ role: "Secretary", name: "Toan Do", note: "Secondary point of contact" },
	{ role: "Treasurer", name: "William Maynard" },
	{ role: "Branding Officer", name: "Zahra Wahidi" }
];

export const clubEmail = "arc.gmu.team@gmail.com";

export const githubUrl = "https://github.com/ARC-GMU";

export const helpLinks: LinkItem[] = [
	{ label: "ASK IN DISCORD", href: discordUrl, external: true },
	{ label: "EMAIL US", href: `mailto:${clubEmail}`, external: false }
];

export const guideFaqs: FAQ[] = [
	{ question: "Do I have to be an engineering major?", answer: "No. We welcome all majors." },
	{ question: "Do I have to be a Mason student?", answer: "No. Non-Mason students are welcome to participate in club activities." },
	{ question: "I have zero robotics experience. Can I still join?", answer: "Yes. Most of us started from zero. Follow the learning path on this page and come to a workshop." },
	{ question: "Are there dues?", answer: "No. ARC does not require dues to join or participate." },
	{
		question: "How do I become a member?",
		answer: "Come to one General Meeting and check in with the QR code. Also sign up on Mason360, join the Discord, and create a website account so your attendance is tracked."
	},
	{
		question: "Do I have to come to every meeting?",
		answer: "There is no attendance requirement, but you will get the most out of ARC by coming regularly and staying active with your team."
	},
	{
		question: "Can I use the lab whenever I want?",
		answer: "No. Club lab time happens during Maker Meetings, which you request with an officer. The MIX maker space is open to anyone."
	},
	{ question: "How do I join the RAVC competition team?", answer: "Be an active member and submit the Core Team Application Form, found under Resources > Forms." },
	{ question: "Can I start my own project?", answer: "Yes. Submit the Project Proposal Form with at least 4 interested members." },
	{
		question: "How do I join a project team?",
		answer: "Ask in Discord or at a General Meeting. Every team has its own Discord channel. If you already have a group and want to start a new team, ping @Adith on Discord with your team members and team name."
	},
	{
		question: "I want to help but not build robots. Is there a place for me?",
		answer: "Yes. The Business Team needs project managers, finance, marketing, video editing, and photography help. Apply with the Business Team form under Resources > Forms."
	}
];

export function mergeFaqs(primary: FAQ[], extra: FAQ[]): FAQ[] {
	const seenQuestions = new Set(primary.map((faq) => faq.question.trim().toLowerCase()));
	return [...primary, ...extra.filter((faq) => !seenQuestions.has(faq.question.trim().toLowerCase()))];
}
