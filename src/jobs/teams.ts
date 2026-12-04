/**
 * The Jobs desk's teams. Each lab names its teams its own way ("Sales", "Go
 * To Market"; "Scaling", "Software Engineering - Infrastructure"), so the
 * paper sorts them into a few of its own, and the page, the team pages, the
 * feeds and the period lines all use those. The stored data keeps each lab's
 * own name, so a change to this map applies to the past too.
 *
 * A team not in the map is filed under "Other", and `bun run jobs` names it,
 * so it can be added here.
 */

export const TEAMS = [
	"Research",
	"Engineering",
	"Infrastructure",
	"Hardware & Robotics",
	"Product & Design",
	"Sales & Partnerships",
	"Marketing & Communications",
	"Security",
	"Trust & Safety",
	"Legal & Policy",
	"Finance",
	"People & Operations",
] as const;

export type Team = (typeof TEAMS)[number] | "Other";

/** Each lab's name for a team, to the paper's; "company/name" for a name one lab means differently. */
const MAP: Record<string, Team> = {
	// Research
	"AI Research & Engineering": "Research",
	Research: "Research",

	// Engineering: product and applied engineering
	"Engineering & Design - Product": "Engineering",
	"Core Engineering": "Engineering",
	"Core Product & Platform": "Engineering",
	// OpenAI's Applied AI builds ChatGPT and the API; Anthropic's works with customers.
	"openai/Applied AI": "Engineering",
	"Data Science": "Engineering",
	"Data Science & Analytics": "Engineering",

	// Infrastructure: compute, scaling, training stack
	"Software Engineering - Infrastructure": "Infrastructure",
	Scaling: "Infrastructure",
	Compute: "Infrastructure",
	"Research Infrastructure (ML Infrastructure and Training Stack)": "Infrastructure",

	Hardware: "Hardware & Robotics",
	Robotics: "Hardware & Robotics",
	"Consumer Devices": "Hardware & Robotics",

	"Product Management": "Product & Design",
	"Product Management, Support, & Operations": "Product & Design",
	"Product Operations": "Product & Design",
	"Product Design": "Product & Design",
	Design: "Product & Design",
	"Technical Program Management": "Product & Design",

	Sales: "Sales & Partnerships",
	"Go To Market": "Sales & Partnerships",
	"anthropic/Applied AI": "Sales & Partnerships",
	"Forward Deployed Engineering": "Sales & Partnerships",
	Partnerships: "Sales & Partnerships",
	"Product Partnerships": "Sales & Partnerships",
	"OpenAI for Gov": "Sales & Partnerships",
	"Life Sciences": "Sales & Partnerships",

	Marketing: "Marketing & Communications",
	"Marketing & Brand": "Marketing & Communications",
	Communications: "Marketing & Communications",
	"Technical Education": "Marketing & Communications",

	Security: "Security",
	"Security & IT": "Security",
	"Corporate Security": "Security",
	IT: "Security",

	"Safeguards (Trust & Safety)": "Trust & Safety",
	"Intelligence & Investigations": "Trust & Safety",
	"Product Policy": "Trust & Safety",

	Legal: "Legal & Policy",
	"Public Policy": "Legal & Policy",
	"Global Affairs": "Legal & Policy",
	Policy: "Legal & Policy",
	"Public Benefit": "Legal & Policy",

	Finance: "Finance",
	"Strategic Finance": "Finance",

	People: "People & Operations",
	Workplace: "People & Operations",
	Operations: "People & Operations",
	"User Operations": "People & Operations",
	"Strategy & Operations": "People & Operations",
	"Executive Operations": "People & Operations",
	"XYZ - Exec": "People & Operations",
};

/** The paper's team for a lab's: teamOf("openai", "Go To Market") → "Sales & Partnerships". */
export const teamOf = (company: string, team: string): Team =>
	MAP[`${company}/${team}`] ?? MAP[team] ?? ((TEAMS as readonly string[]).includes(team) ? (team as Team) : "Other");

/** Whether the map knows a lab's team; the capture names the ones it doesn't. */
export const isMapped = (company: string, team: string) => `${company}/${team}` in MAP || team in MAP;
