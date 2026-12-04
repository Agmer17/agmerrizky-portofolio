<!-- src/lib/components/projects/project-dialog.svelte -->
<script lang="ts">
	import * as Dialog from '#lib/components/ui/dialog/index.js';
	import * as Drawer from '#lib/components/ui/drawer/index.js';
	import { isDesktop } from '#lib/hooks/responsive-hooks.ts';
	import type { Project } from '#lib/components/custom/project-showcase/showcase.ts';
	import ProjectDetail from './project-detail.svelte';

	let { project, open = $bindable(false) }: { project: Project | null; open: boolean } = $props();
</script>

{#if project}
	{#if isDesktop.current}
		<Dialog.Root bind:open>
			<Dialog.Content class="max-h-[90svh] overflow-y-auto sm:max-w-3xl">
				<Dialog.Header>
					<Dialog.Title>{project.title}</Dialog.Title>
					<Dialog.Description>{project.tagline}</Dialog.Description>
				</Dialog.Header>

				<ProjectDetail {project} />
			</Dialog.Content>
		</Dialog.Root>
	{:else}
		<Drawer.Root bind:open>
			<Drawer.Content class="max-h-[92svh]">
				<Drawer.Header class="text-start">
					<Drawer.Title>{project.title}</Drawer.Title>
					<Drawer.Description>{project.tagline}</Drawer.Description>
				</Drawer.Header>

				<div class="overflow-y-auto px-4 pb-2">
					<ProjectDetail {project} />
				</div>

				<Drawer.Footer>
					<Drawer.Close>Tutup</Drawer.Close>
				</Drawer.Footer>
			</Drawer.Content>
		</Drawer.Root>
	{/if}
{/if}
