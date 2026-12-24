<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import Navbar from './components/Navbar.vue'
import SocialNetworks from './components/SocialNetworks.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import CommunitySection from './components/CommunitySection.vue'
import Icon from './components/Icon.vue'
import { affiliations, certifications, copy, profile, projects } from './data/profile'

const lang = ref('es')
const t = computed(() => copy[lang.value])
const currentYear = new Date().getFullYear()

onMounted(() => {
  const saved = window.localStorage.getItem('ushieru-lang')
  if (saved === 'es' || saved === 'en') {
    lang.value = saved
  }
})

watch(
  lang,
  (next) => {
    document.documentElement.lang = next
    window.localStorage.setItem('ushieru-lang', next)
  },
  { immediate: true },
)
</script>

<template>
  <div class="min-h-screen bg-canvas text-ink-primary">
    <Navbar :lang="lang" :labels="t.nav" @update:lang="lang = $event" />

    <main>
      <!-- Hero -->
      <section class="mx-auto max-w-5xl px-6 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-20">
        <div class="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12">
          <div class="animate-enter md:col-span-8">
            <p class="font-mono text-xs text-ink-muted sm:text-[13px]">
              @{{ profile.handle }} · {{ t.hero.role }}
            </p>

            <h1 class="mt-4 text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-ink-primary sm:text-6xl">
              {{ profile.name }}
            </h1>

            <p class="mt-5 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg sm:leading-[1.6]">
              {{ t.hero.summary }}
            </p>

            <div class="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                class="inline-flex h-11 items-center gap-2 rounded-lg bg-ink-primary px-5 text-sm font-medium text-canvas transition-[background-color,transform] duration-150 ease-out hover:bg-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                <span>{{ t.hero.primaryCta }}</span>
                <Icon name="arrow-down" :size="16" />
              </a>
            </div>

            <div class="mt-8 border-t border-white/[0.08] pt-6">
              <SocialNetworks :socials="profile.socials" />
            </div>
          </div>

          <aside class="animate-enter md:col-span-4" style="animation-delay: 50ms">
            <div class="rounded-2xl border border-white/[0.08] bg-surface p-5">
              <div class="overflow-hidden rounded-xl border border-white/[0.08] bg-canvas">
                <img
                  :src="profile.avatar"
                  :alt="profile.name"
                  width="320"
                  height="320"
                  class="aspect-square w-full object-cover"
                />
              </div>

              <dl class="mt-5 space-y-3 border-t border-white/[0.08] pt-4 text-xs">
                <div class="flex items-baseline justify-between gap-4">
                  <dt class="text-ink-muted">{{ t.hero.focusLabel }}</dt>
                  <dd class="font-mono text-ink-secondary text-right">{{ profile.focus[lang] }}</dd>
                </div>
                <div class="flex items-baseline justify-between gap-4">
                  <dt class="text-ink-muted">{{ t.hero.sectorsLabel }}</dt>
                  <dd class="font-mono text-ink-secondary text-right">{{ profile.sectors[lang] }}</dd>
                </div>
                <div class="flex items-baseline justify-between gap-4">
                  <dt class="text-ink-muted">{{ t.hero.locationLabel }}</dt>
                  <dd class="font-mono text-ink-secondary text-right">{{ profile.location[lang] }}</dd>
                </div>
                <div class="flex items-baseline justify-between gap-4">
                  <dt class="text-ink-muted">{{ t.hero.orgLabel }}</dt>
                  <dd class="font-mono text-ink-secondary text-right">GDG Guadalajara</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>

      <ProjectsSection :lang="lang" :labels="t.projects" :projects="projects" />
      <CommunitySection
        :lang="lang"
        :labels="t.community"
        :affiliations="affiliations"
        :certifications="certifications"
      />
    </main>

    <footer class="border-t border-white/[0.08] py-10">
      <div class="mx-auto flex max-w-5xl flex-col gap-4 px-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div class="flex items-center gap-3 text-xs text-ink-muted">
          <span class="font-mono tabular-nums">© {{ currentYear }}</span>
          <span class="text-white/20">·</span>
          <span>{{ profile.name }}</span>
          <span class="text-white/20">·</span>
          <span>{{ t.footer.builtWith }}</span>
        </div>

        <SocialNetworks :socials="profile.socials" />
      </div>
    </footer>
  </div>
</template>
