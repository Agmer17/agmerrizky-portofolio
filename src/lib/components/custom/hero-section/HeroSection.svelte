<script>
	import profilePicture from '#lib/assets/dummy.png';
	import { Monitor } from '@lucide/svelte';
</script>

<section
	class="mx-auto grid min-h-svh w-full max-w-7xl grid-cols-1 items-center gap-8 px-6 py-12 sm:px-10 md:grid-cols-[1.1fr_0.9fr] md:gap-4 md:px-12 lg:px-16"
>
	<!-- Hero Image -->
	<div class="order-1 flex items-center justify-center md:order-2">
		<div
			class="relative aspect-square w-[min(75vw,20rem)] sm:w-[min(70vw,23rem)] md:w-full md:max-w-[30rem]"
		>
			<!-- Main oval shape -->
			<div
				aria-hidden="true"
				class="absolute top-1/2 left-1/2 h-[72%] w-[88%] -translate-x-1/2 -translate-y-1/2 rotate-[-15deg] rounded-[50%] bg-primary/20"
			></div>

			<!-- Outline -->
			<div
				aria-hidden="true"
				class="absolute inset-[8%] rounded-full border border-primary/30"
			></div>

			<!-- Decorative shapes -->
			<div
				aria-hidden="true"
				class="absolute top-[10%] right-[10%] size-6 rounded-full bg-accent"
			></div>

			<div
				aria-hidden="true"
				class="absolute bottom-[16%] left-[5%] size-10 rounded-full bg-primary/40"
			></div>

			<div
				aria-hidden="true"
				class="absolute right-[5%] bottom-[25%] size-4 rounded-full bg-accent/70"
			></div>

			<!-- Profile Picture -->
			<img
				src={profilePicture}
				alt="Rizky Ramadhan Agmer"
				class="relative z-10 h-full w-full object-contain drop-shadow-[0_16px_30px_rgb(0_0_0/0.12)]"
			/>
		</div>
	</div>

	<!-- Hero Content -->
	<div
		class="order-2 flex flex-col items-center gap-5 text-center md:order-1 md:items-start md:text-left"
	>
		<!-- Introduction -->
		<div
			class="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase sm:text-sm"
		>
			<Monitor />
			Fullstack Developer & Anime Enthusiast
		</div>

		<!-- Name -->
		<h1 class="text-[clamp(2.75rem,7vw,5.75rem)] leading-[0.95] font-black tracking-[-0.06em]">
			<span class="block text-foreground">Rizky</span>
			<span class="block text-secondary">Ramadhan</span>
			<span class="block text-accent"> Agmer </span>
		</h1>

		<!-- Description -->
		<p class="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
			Suka bikin backend yang rapi, dan sesekali nyasar ke frontend. Kalau gak lagi ngoding, aku
			lagi nonton anime atau mulai side project baru (yang sebelumnya belum selesai wkwk).
		</p>

		<!-- Interests -->
		<div class="flex flex-wrap justify-center gap-2 md:justify-start">
			<span
				class="rounded-full border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground"
			>
				Software Engineering
			</span>
			<span
				class="rounded-full border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground"
			>
				wibu :3
			</span>
			<span
				class="rounded-full border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground"
			>
				Anime
			</span>
		</div>
	</div>
</section>
