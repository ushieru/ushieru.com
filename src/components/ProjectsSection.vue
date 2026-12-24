<script setup>
import { computed } from 'vue'
import Icon from './Icon.vue'

const props = defineProps({
  lang: {
    type: String,
    required: true,
  },
  labels: {
    type: Object,
    required: true,
  },
  projects: {
    type: Array,
    required: true,
  },
})

const featuredProjects = computed(() => props.projects.filter((p) => p.featured))
const otherProjects = computed(() => props.projects.filter((p) => !p.featured))
</script>

<template>
  <section id="projects" class="border-t border-white/[0.08] py-16 sm:py-24">
    <div class="mx-auto max-w-5xl px-6 sm:px-8">
      <div class="mb-10 flex flex-col gap-2">
        <h2 class="text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-ink-primary sm:text-[32px]">
          {{ labels.title }}
        </h2>
        <p class="max-w-xl text-sm text-ink-secondary sm:text-[15px]">
          {{ labels.subtitle }}
        </p>
      </div>

      <!-- Featured flagship projects -->
      <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
        <article
          v-for="project in featuredProjects"
          :key="project.repo"
          class="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-surface p-6 transition-colors duration-150 ease-out hover:border-white/[0.16]"
        >
          <div>
            <div class="flex items-center justify-between gap-4">
              <div class="flex items-center gap-3 font-mono text-xs text-ink-muted tabular-nums">
                <span>{{ project.index }}</span>
                <span class="text-white/20">/</span>
                <span>{{ project.context }}</span>
              </div>
              <a
                :href="project.url"
                target="_blank"
                rel="noreferrer"
                class="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-ink-secondary transition-colors duration-150 ease-out hover:bg-raised hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <span>{{ labels.repoAction }}</span>
                <Icon name="arrow-up-right" :size="14" />
              </a>
            </div>

            <h3 class="mt-5 text-xl font-medium tracking-[-0.01em] text-ink-primary">
              <a
                :href="project.url"
                target="_blank"
                rel="noreferrer"
                class="rounded transition-colors duration-150 ease-out hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                {{ project.name }}
              </a>
            </h3>

            <p class="mt-1.5 font-mono text-xs text-ink-muted">
              {{ project.highlight[lang] }}
            </p>

            <p class="mt-4 text-sm leading-relaxed text-ink-secondary">
              {{ project.description[lang] }}
            </p>
          </div>

          <dl class="mt-6 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-4 text-xs">
            <div>
              <dt class="text-ink-muted">{{ labels.specStack }}</dt>
              <dd class="mt-1 font-mono text-ink-secondary">
                {{ project.stack.join(' · ') }}
              </dd>
            </div>
            <div>
              <dt class="text-ink-muted">{{ labels.specLicense }}</dt>
              <dd class="mt-1 font-mono text-ink-secondary">
                {{ project.license }}
              </dd>
            </div>
          </dl>
        </article>
      </div>

      <!-- Remaining projects in a structured tabular index -->
      <div class="mt-12">
        <p class="mb-4 text-sm font-medium text-ink-secondary">
          {{ labels.archiveLabel }}
        </p>

        <div class="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          <article
            v-for="project in otherProjects"
            :key="project.repo"
            class="grid grid-cols-1 gap-3 py-5 transition-colors duration-150 ease-out sm:grid-cols-12 sm:items-baseline sm:gap-6"
          >
            <div class="flex items-baseline gap-3 sm:col-span-3">
              <span class="font-mono text-xs text-ink-muted tabular-nums">{{ project.index }}</span>
              <h3 class="text-[15px] font-medium text-ink-primary">
                <a
                  :href="project.url"
                  target="_blank"
                  rel="noreferrer"
                  class="rounded transition-colors duration-150 ease-out hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  {{ project.name }}
                </a>
              </h3>
            </div>

            <p class="text-sm leading-relaxed text-ink-secondary sm:col-span-5">
              {{ project.description[lang] }}
            </p>

            <div class="font-mono text-xs text-ink-muted sm:col-span-2">
              {{ project.stack.join(' · ') }}
            </div>

            <div class="flex items-center gap-4 sm:col-span-2 sm:justify-end">
              <a
                :href="project.url"
                target="_blank"
                rel="noreferrer"
                class="inline-flex items-center gap-1 rounded text-xs text-ink-secondary transition-colors duration-150 ease-out hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <span>{{ labels.repoAction }}</span>
                <Icon name="arrow-up-right" :size="14" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
