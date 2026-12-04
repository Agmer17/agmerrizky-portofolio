import cosplayinThumbnail from "#lib/assets/projects/cosplayin.png"
export type ProjectImage = {
	src: string;
	alt: string;
};

export type ProjectStatus = 'completed' | 'in-progress' | 'archived';

export type Project = {
	slug: string;
	title: string;
	tagline: string;
	description: string;
	role: string;
	year: number;
	status: ProjectStatus;
	thumbnail: ProjectImage;
	images: ProjectImage[];
	techStack: string[];
	highlights: string[];
	repoUrl?: string;
	demoUrl?: string;
};


export const projects: Project[] = [
	{
		slug : "COSPLAYIN",
		title : "cosplayin.me",
		tagline : "Cosplay aja dulu",
		description : "Platform sosial media cosplay khusus daerah jabodetabek dengan banyak fitur yg mantep",
		role : "FULLSTACK",
		year : 2026,
		status : "in-progress",
		thumbnail : {
			src : cosplayinThumbnail,
			alt : ""
		},
		images : [{
			src : cosplayinThumbnail,
			alt : ""
		},],
		techStack : ["java", "typescript", "springboot", "next js", "redis", "postgresql"],
		highlights : []
	}
]