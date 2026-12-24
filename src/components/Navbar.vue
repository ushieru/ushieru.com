<script setup>
defineProps({
  lang: {
    type: String,
    required: true,
  },
  labels: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['update:lang'])
</script>

<template>
  <header class="sticky top-0 z-30 border-b border-white/[0.08] bg-canvas/90 backdrop-blur-sm">
    <div class="mx-auto flex h-16 max-w-5xl items-center justify-between px-6 sm:px-8">
      <a
        href="#"
        class="flex items-center gap-3 rounded-lg text-ink-primary transition-colors duration-150 ease-out hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
      >
        <img
          src="/favicon.svg"
          alt="Ushieru"
          width="32"
          height="32"
          class="h-8 w-8 rounded-full border border-white/[0.08]"
        />
        <span class="text-[15px] font-medium tracking-normal">Ushieru</span>
      </a>

      <div class="flex items-center gap-6">
        <nav aria-label="Primary" class="hidden items-center gap-6 sm:flex">
          <a
            href="#projects"
            class="text-sm text-ink-secondary transition-colors duration-150 ease-out hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas rounded"
          >
            {{ labels.projects }}
          </a>
          <a
            href="#community"
            class="text-sm text-ink-secondary transition-colors duration-150 ease-out hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas rounded"
          >
            {{ labels.community }}
          </a>
        </nav>

        <div
          role="group"
          aria-label="Language"
          class="flex items-center rounded-lg border border-white/[0.08] bg-surface p-0.5 font-mono text-xs"
        >
          <button
            type="button"
            :aria-pressed="lang === 'es'"
            @click="emit('update:lang', 'es')"
            class="rounded-md px-2.5 py-1 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            :class="
              lang === 'es'
                ? 'bg-raised text-ink-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
                : 'text-ink-muted hover:text-ink-secondary'
            "
          >
            es
          </button>
          <button
            type="button"
            :aria-pressed="lang === 'en'"
            @click="emit('update:lang', 'en')"
            class="rounded-md px-2.5 py-1 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            :class="
              lang === 'en'
                ? 'bg-raised text-ink-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
                : 'text-ink-muted hover:text-ink-secondary'
            "
          >
            en
          </button>
        </div>
      </div>
    </div>
  </header>
</template>
