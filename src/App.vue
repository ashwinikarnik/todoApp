<template>
  <TodoDashboard />
</template>

<script>
import TodoDashboard from './components/TodoDashboard.vue'

export default {
  name: 'App',
  components: {
    TodoDashboard
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
  min-height: 100vh;
  padding: 20px;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background-color: #f5f5f5;
}
</style>
