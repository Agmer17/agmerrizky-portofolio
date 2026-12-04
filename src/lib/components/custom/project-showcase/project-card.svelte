<!-- src/lib/components/projects/project-card.svelte -->
<script lang="ts">
	import { Badge } from '#lib/components/ui/badge/index.js';
	import type { Project, ProjectStatus } from '#lib/components/custom/project-showcase/showcase.ts';

	let { project, onselect }: { project: Project; onselect: (project: Project) => void } = $props();

	const statusLabel: Record<ProjectStatus, string> = {
		completed: 'Selesai',
		'in-progress': 'Dikerjakan',
		archived: 'Arsip'
	};
</script>

<button
	type="button"
	onclick={() => onselect(project)}
	class="group block overflow-hidden rounded-xl border bg-card text-left text-card-foreground transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
>
	<span class="relative block aspect-video overflow-hidden bg-muted">
		<img
			src={project.thumbnail.src}
			alt={project.thumbnail.alt}
			loading="lazy"
			class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
		/>
		<Badge variant="secondary" class="absolute top-3 left-3">
			{statusLabel[project.status]}
		</Badge>
	</span>

	<span class="flex flex-col gap-3 p-5">
		<span class="flex flex-col gap-1">
			<span class="text-lg leading-tight font-bold">{project.title}</span>
			<span class="line-clamp-2 text-sm text-muted-foreground">{project.tagline}</span>
		</span>

		<span class="flex flex-wrap gap-1.5">
			{#each project.techStack.slice(0, 4) as tech, idx (idx)}
				<Badge variant="outline">{tech}</Badge>
			{/each}
		</span>
	</span>
</button>
