<script setup>
import { site } from '~/site.config'
</script>

<template>
  <a :href="`mailto:${site.email}`" font-mono>{{ site.email }}</a>
</template>
