<template>
  <AsuHeader />
  <TodoDashboard />
</template>

<script>
import AsuHeader from './components/AsuHeader.vue'
import TodoDashboard from './components/TodoDashboard.vue'

export default {
  name: 'App',
  components: {
    AsuHeader,
    TodoDashboard
  }
}
</script>
