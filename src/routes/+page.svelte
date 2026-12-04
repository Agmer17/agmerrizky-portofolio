<script lang="ts">
	import HeroSection from '#lib/components/custom/hero-section/HeroSection.svelte';
	import ProjectShowcase from '#lib/components/custom/project-showcase/ProjectShowcase.svelte';
	import TechStackSection from '#lib/components/custom/tech-stack/TechStackSection.svelte';
</script>

<svelte:head>
	<title>Rizky Ramadhan Agmer | Fullstack Developer</title>
	<meta
		name="description"
		content="Fullstack developer, technology enthusiast, and anime enjoyer."
	/>
</svelte:head>

<main class="min-h-svh w-full overflow-hidden bg-background">
	<HeroSection />
	<TechStackSection />
	<ProjectShowcase />
</main>
