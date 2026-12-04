<script lang="ts">
	import { currentStack, techGroups } from '#lib/components/custom/tech-stack/tech-stack.ts';
</script>

<section
	id="tech-stack"
	class="w-full border-y border-border/60 bg-background py-20 sm:py-24 lg:py-32"
>
	<div class="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-16">
		<!-- Section Header -->
		<header class="mb-14 flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
			<div class="max-w-2xl">
				<p
					class="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-muted-foreground uppercase sm:text-sm"
				>
					<span class="size-2 rounded-full bg-primary"></span>
					What I Work With
				</p>

				<h2 class="mt-4 text-4xl font-black tracking-[-0.06em] sm:text-5xl md:text-6xl">
					Tech <span class="text-muted-foreground">Stack.</span>
				</h2>

				<p class="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
					A collection of languages, frameworks, and tools I use to build things, solve problems,
					and bring ideas into reality.
				</p>
			</div>

			<!-- Stack Counter -->
			<div class="flex items-end gap-3 border-l-2 border-primary pl-4">
				<span class="text-5xl leading-none font-black tracking-[-0.06em] tabular-nums">
					{currentStack.length.toString().padStart(2, '0')}
				</span>

				<div class="pb-0.5">
					<p class="text-xs font-bold tracking-widest uppercase">Technologies</p>
					<p class="text-xs text-muted-foreground">And counting...</p>
				</div>
			</div>
		</header>

		<!-- Tech Stack Groups -->
		<div class="space-y-10">
			{#each techGroups as group (group.title)}
				<section
					class="grid gap-6 border-t border-border/70 pt-8 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-8"
				>
					<!-- Category Info -->
					<div>
						<h3 class="flex items-center gap-2 text-sm font-bold tracking-wider uppercase">
							<span class="size-1.5 rounded-full bg-primary"></span>
							{group.title}
						</h3>

						<p class="mt-2 max-w-56 text-xs leading-relaxed text-muted-foreground">
							{group.description}
						</p>
					</div>

					<!-- Technology Grid -->
					<div class="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-3">
						{#each group.items as tech (tech.name)}
							<article
								class="group relative flex min-h-[4.75rem] items-center gap-3 rounded-xl border border-border/70 bg-card/40 p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-accent/40 sm:p-4"
							>
								<!-- Technology Icon -->
								<div
									class="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-muted/60 transition-colors duration-200 group-hover:border-primary/20 group-hover:bg-primary/10"
								>
									<img
										src={tech.icon_url}
										alt=""
										loading="lazy"
										decoding="async"
										class="size-7 object-contain transition-transform duration-200 group-hover:scale-105"
									/>
								</div>

								<!-- Technology Name -->
								<p
									class="text-xs font-semibold tracking-tight transition-colors duration-200 group-hover:text-primary sm:text-sm"
								>
									{tech.name}
								</p>

								<!-- Subtle Accent -->
								<span
									aria-hidden="true"
									class="absolute top-3 right-3 size-1.5 rounded-full bg-primary opacity-0 transition-opacity duration-200 group-hover:opacity-60"
								></span>
							</article>
						{/each}
					</div>
				</section>
			{/each}
		</div>

		<!-- Footer Note -->
		<div
			class="mt-14 flex flex-col gap-2 border-t border-border/70 pt-6 sm:flex-row sm:items-center sm:justify-between"
		>
			<p class="text-xs text-muted-foreground">
				Always learning. Always building. Always bored lol
			</p>

			<p class="text-xs text-muted-foreground">My stack is evolving every single day</p>
		</div>
	</div>
</section>
