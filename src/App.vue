<script setup lang="ts">
  import { useThemeStore } from '@/stores/theme'

  const themeStore = useThemeStore()
</script>

<template>
  <div class="app">
    <!-- 头部 -->
    <AppHeader />
    <!-- 主体 -->
    <RouterView></RouterView>
  </div>
</template>

<style lang="scss" scoped>

</style>