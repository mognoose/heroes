<template>
  <div class="explore-page">
    <header class="page-header">
      <button class="back-btn" @click="$router.push('/')">← Castle</button>
      <h1>Explore</h1>
    </header>
    <div class="content">
      <p class="placeholder">The world map awaits...</p>
    </div>
  </div>
</template>

<style scoped>
.explore-page {
  min-height: 100dvh;
  background: linear-gradient(180deg, #0f1a0f 0%, #1a3a1a 50%, #0f280f 100%);
  color: #f5e6c8;
  font-family: 'Georgia', 'Times New Roman', serif;
}

.page-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  background: rgba(0, 0, 0, 0.3);
  border-bottom: 1px solid rgba(74, 140, 92, 0.3);
}

.page-header h1 {
  font-size: 1.3rem;
  margin: 0;
}

.back-btn {
  background: none;
  border: 1px solid #4a8c5c;
  color: #b8d4b8;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-family: inherit;
  font-size: 0.85rem;
}

.back-btn:active {
  background: rgba(74, 140, 92, 0.2);
}

.content {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60dvh;
}

.placeholder {
  font-size: 1.2rem;
  color: #8ca88c;
  font-style: italic;
}
</style>
