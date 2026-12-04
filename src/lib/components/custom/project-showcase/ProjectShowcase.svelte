<!-- src/lib/components/projects/project-showcase.svelte -->
<script lang="ts">
	import { projects } from '#lib/components/custom/project-showcase/showcase.ts';
	import type { Project } from '#lib/components/custom/project-showcase/showcase.ts';
	import ProjectCard from './project-card.svelte';
	import ProjectDialog from './project-dialog.svelte';

	let selected = $state<Project | null>(null);
	let open = $state(false);

	function handleSelect(project: Project) {
		selected = project;
		open = true;
	}
</script>

<section
	id="projects"
	class="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 py-16 sm:px-10 md:px-12 lg:px-16"
>
	<div class="flex flex-col gap-3">
		<p class="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase sm:text-sm">
			Projects
		</p>
		<h2 class="text-[clamp(2rem,5vw,3.5rem)] leading-none font-black tracking-[-0.04em]">
			<span class="text-foreground">Yang pernah</span>
			<span class="text-accent">gua bikin</span>
		</h2>
	</div>

	<div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
		{#each projects as project (project.slug)}
			<ProjectCard {project} onselect={handleSelect} />
		{/each}
	</div>
</section>

<ProjectDialog project={selected} bind:open />
