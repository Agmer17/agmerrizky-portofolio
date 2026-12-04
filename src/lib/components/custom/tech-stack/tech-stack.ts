
export type TechStack = {
    name: string;
    icon_url: string;
};

export type TechGroup = {
    title: string;
    description: string;
    items: TechStack[];
};

export const techGroups: TechGroup[] = [
    {
        title: "Languages",
        description: "The languages I use to bring ideas to life.",
        items: [
            {
                name: "Java",
                icon_url: "https://icon.icepanel.io/Technology/svg/Java.svg"
            },
            {
                name: "TypeScript",
                icon_url: "https://icon.icepanel.io/Technology/svg/TypeScript.svg"
            },
            {
                name: "Go",
                icon_url: "https://icon.icepanel.io/Technology/svg/Go.svg"
            },
            {
                name: "Rust",
                icon_url: "https://icon.icepanel.io/Technology/png-shadow-512/Rust.png"
            },
            {
                name: "Python",
                icon_url: "https://icon.icepanel.io/Technology/svg/Python.svg"
            },
            {
                name: "PHP",
                icon_url: "https://icon.icepanel.io/Technology/svg/PHP.svg"
            }
        ]
    },
    {
        title: "Frameworks & Libraries",
        description: "The tools behind my applications.",
        items: [
            {
                name: "Spring Boot",
                icon_url: "https://icon.icepanel.io/Technology/svg/Spring.svg"
            },
            {
                name: "React",
                icon_url: "https://icon.icepanel.io/Technology/svg/React.svg"
            },
            {
                name: "Next.js",
                icon_url: "https://icon.icepanel.io/Technology/png-shadow-512/Next.js.png"
            },
            {
                name: "Svelte",
                icon_url: "https://icon.icepanel.io/Technology/svg/Svelte.svg"
            }
        ]
    },
    {
        title: "Data & Infrastructure",
        description: "Managing data, caching, and infrastructure.",
        items: [
            {
                name: "PostgreSQL",
                icon_url: "https://icon.icepanel.io/Technology/svg/PostgreSQL.svg"
            },
            {
                name: "MySQL",
                icon_url: "https://icon.icepanel.io/Technology/svg/MySQL.svg"
            },
            {
                name: "Redis",
                icon_url: "https://icon.icepanel.io/Technology/svg/Redis.svg"
            },
            {
                name: "NGINX",
                icon_url: "https://icon.icepanel.io/Technology/svg/NGINX.svg"
            }
        ]
    }
];

// Flat array, useful for other sections or components.
export const currentStack: TechStack[] = techGroups.flatMap(
    (group) => group.items
);
