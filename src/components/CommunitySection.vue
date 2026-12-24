<script setup>
import Icon from './Icon.vue'

defineProps({
  lang: {
    type: String,
    required: true,
  },
  labels: {
    type: Object,
    required: true,
  },
  affiliations: {
    type: Array,
    required: true,
  },
  certifications: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <section id="community" class="border-t border-white/[0.08] py-16 sm:py-24">
    <div class="mx-auto max-w-5xl px-6 sm:px-8">
      <div class="mb-10 flex flex-col gap-2">
        <h2 class="text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-ink-primary sm:text-[32px]">
          {{ labels.title }}
        </h2>
        <p class="max-w-xl text-sm text-ink-secondary sm:text-[15px]">
          {{ labels.subtitle }}
        </p>
      </div>

      <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
        <article
          v-for="item in affiliations"
          :key="item.name"
          class="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-surface p-6"
        >
          <div>
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono text-xs text-ink-muted tabular-nums">{{ item.index }}</span>
              <a
                v-if="item.url"
                :href="item.url"
                target="_blank"
                rel="noreferrer"
                :aria-label="item.name"
                class="rounded p-1 text-ink-muted transition-colors duration-150 ease-out hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <Icon name="arrow-up-right" :size="16" />
              </a>
            </div>

            <h3 class="mt-4 text-lg font-medium text-ink-primary">
              <a
                v-if="item.url"
                :href="item.url"
                target="_blank"
                rel="noreferrer"
                class="rounded transition-colors duration-150 ease-out hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                {{ item.name }}
              </a>
              <span v-else>{{ item.name }}</span>
            </h3>

            <p class="mt-1 text-sm text-ink-muted">
              {{ item.role[lang] }}
            </p>

            <p class="mt-4 text-sm leading-relaxed text-ink-secondary">
              {{ item.description[lang] }}
            </p>
          </div>
        </article>
      </div>

      <!-- Selected certifications -->
      <div class="mt-12">
        <div class="mb-4 flex items-baseline justify-between gap-4">
          <h3 class="text-sm font-medium text-ink-secondary">
            {{ labels.certificationsTitle }}
          </h3>
          <a
            href="https://www.credly.com/users/uziel-atlai-cocolan-flores"
            target="_blank"
            rel="noreferrer"
            class="inline-flex items-center gap-1 rounded text-xs text-ink-muted transition-colors duration-150 ease-out hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          >
            <span>{{ labels.certificationsAction }}</span>
            <Icon name="arrow-up-right" :size="14" />
          </a>
        </div>

        <ul class="grid grid-cols-1 divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-surface md:grid-cols-2 md:divide-y-0">
          <li
            v-for="(cert, idx) in certifications"
            :key="cert.name"
            class="flex items-baseline justify-between gap-4 px-5 py-4 text-sm"
            :class="[
              idx >= 2 ? 'md:border-t md:border-white/[0.08]' : '',
              idx % 2 === 1 ? 'md:border-l md:border-white/[0.08]' : '',
            ]"
          >
            <span class="text-ink-primary">{{ cert.name }}</span>
            <span class="shrink-0 font-mono text-xs text-ink-muted">{{ cert.issuer }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
