<!-- src/lib/components/projects/project-detail.svelte -->
<script lang="ts">
	import * as Carousel from '#lib/components/ui/carousel/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { ArrowUpRight, Code } from '@lucide/svelte';
	import type { Project } from '#lib/components/custom/project-showcase/showcase.ts';
	let { project }: { project: Project } = $props();
</script>

<div class="flex flex-col gap-5">
	<div data-vaul-no-drag class="px-1">
		<Carousel.Root opts={{ loop: project.images.length > 1 }} class="w-full">
			<Carousel.Content>
				{#each project.images as image, idx (idx)}
					<Carousel.Item>
						<img
							src={image.src}
							alt={image.alt}
							class="aspect-video w-full rounded-lg border bg-muted object-cover"
						/>
					</Carousel.Item>
				{/each}
			</Carousel.Content>

			{#if project.images.length > 1}
				<Carousel.Previous class="start-2" />
				<Carousel.Next class="end-2" />
			{/if}
		</Carousel.Root>
	</div>

	<div class="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
		<span class="font-medium text-foreground">{project.role}</span>
		<span aria-hidden="true">•</span>
		<span>{project.year}</span>
	</div>

	<p class="leading-relaxed text-muted-foreground">{project.description}</p>

	{#if project.highlights.length > 0}
		<ul class="flex list-disc flex-col gap-1.5 pl-5 text-sm">
			{#each project.highlights as highlight, idx (idx)}
				<li>{highlight}</li>
			{/each}
		</ul>
	{/if}

	<div class="flex flex-wrap gap-1.5">
		{#each project.techStack as tech, idx (idx)}
			<Badge variant="secondary">{tech}</Badge>
		{/each}
	</div>

	{#if project.repoUrl || project.demoUrl}
		<div class="flex flex-wrap gap-2">
			{#if project.repoUrl}
				<Button variant="outline" href={project.repoUrl} target="_blank" rel="noreferrer">
					<Code />
					Source code
				</Button>
			{/if}
			{#if project.demoUrl}
				<Button href={project.demoUrl} target="_blank" rel="noreferrer">
					<ArrowUpRight />
					Kunjungi
				</Button>
			{/if}
		</div>
	{/if}
</div>
