<template>
  <div class="build-page">
    <header class="page-header">
      <button class="back-btn" @click="$router.push('/')">← Castle</button>
      <h1>Build Castle</h1>
    </header>
    <div class="content">
      <p class="placeholder">Construction plans loading...</p>
    </div>
  </div>
</template>

<style scoped>
.build-page {
  min-height: 100dvh;
  background: linear-gradient(180deg, #1a150f 0%, #3a2a1b 50%, #1a150f 100%);
  color: #f5e6c8;
  font-family: 'Georgia', 'Times New Roman', serif;
}

.page-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  background: rgba(0, 0, 0, 0.3);
  border-bottom: 1px solid rgba(140, 122, 74, 0.3);
}

.page-header h1 {
  font-size: 1.3rem;
  margin: 0;
}

.back-btn {
  background: none;
  border: 1px solid #8c7a4a;
  color: #d4c4a0;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-family: inherit;
  font-size: 0.85rem;
}

.back-btn:active {
  background: rgba(140, 122, 74, 0.2);
}

.content {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60dvh;
}

.placeholder {
  font-size: 1.2rem;
  color: #a89878;
  font-style: italic;
}
</style>
