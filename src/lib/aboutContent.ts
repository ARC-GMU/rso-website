export type FocusArea = { icon: string; title: string; text: string };

export const focusAreas: FocusArea[] = [
	{
		icon: "mdi:robot-outline",
		title: "Autonomous systems",
		text: "Robots that sense, navigate and make decisions on their own."
	},
	{
		icon: "mdi:quadcopter",
		title: "Drone hardware",
		text: "Building, testing and maintaining the drones we fly."
	},
	{
		icon: "mdi:graph-outline",
		title: "Multi-robot software",
		text: "Tools that connect, monitor and command teams of robots."
	},
	{
		icon: "mdi:cube-scan",
		title: "Simulation",
		text: "Virtual environments to test systems before they move."
	},
	{
		icon: "mdi:trophy-outline",
		title: "Competitions",
		text: "National events like the Raytheon AVC and NASA challenges."
	},
	{
		icon: "mdi:play-circle-outline",
		title: "Education and content",
		text: "Robotics videos, challenges and workshops for everyone."
	}
];

export const highlight = {
	value: "2x",
	label: "RAYTHEON AVC",
	detail: "1st place in 2024 and 2026",
	icon: "mdi:trophy-outline"
};
