<template>
  <div class="app-wrapper">
    <AsuHeader />
    <main class="app-main">
      <TodoDashboard />
    </main>
    <AsuFooter />
  </div>
</template>

<script>
import AsuHeader from './components/AsuHeader.vue'
import AsuFooter from './components/AsuFooter.vue'
import TodoDashboard from './components/TodoDashboard.vue'

export default {
  name: 'App',
  components: {
    AsuHeader,
    AsuFooter,
    TodoDashboard
  }
}
</script>

<style>
.app-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app-main {
  flex: 1;
}
</style>
