<template>
  <div class="castle-view-page">
    <CastleView @navigate="onNavigate" />
  </div>
</template>

<script setup lang="ts">
const router = useRouter()

function onNavigate(destination: 'explore' | 'build') {
  router.push(`/${destination}`)
}
</script>

<style scoped>
.castle-view-page {
  width: 100%;
  height: 100dvh;
}
</style>
