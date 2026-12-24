<script setup>
import Icon from './Icon.vue'

defineProps({
  socials: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <ul class="flex flex-wrap items-center gap-5">
    <li v-for="item in socials" :key="item.id">
      <a
        :href="item.url"
        target="_blank"
        rel="noreferrer"
        class="group inline-flex items-center gap-2 rounded-md py-1 text-sm text-ink-secondary transition-colors duration-150 ease-out hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
      >
        <Icon
          :name="item.icon"
          :size="16"
          class="text-ink-muted transition-colors duration-150 ease-out group-hover:text-ink-primary"
        />
        <span>{{ item.label }}</span>
      </a>
    </li>
  </ul>
</template>
