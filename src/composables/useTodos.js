import { ref } from 'vue'
import { generateId } from '@/utils/helpers'

export function useTodos() {
  const tasks = ref([])
  const newTask = ref('')
  const editingId = ref(null)
  const editText = ref('')

  const addTask = () => {
    if (newTask.value.trim()) {
      tasks.value.push({
        id: generateId(),
        text: newTask.value.trim(),
        completed: false
      })
      newTask.value = ''
    }
  }

  const startEdit = (task) => {
    editingId.value = task.id
    editText.value = task.text
  }

  const saveEdit = (id) => {
    if (editText.value.trim()) {
      const task = tasks.value.find(t => t.id === id)
      if (task) {
        task.text = editText.value.trim()
      }
    }
    cancelEdit()
  }

  const cancelEdit = () => {
    editingId.value = null
    editText.value = ''
  }

  const deleteTask = (id) => {
    tasks.value = tasks.value.filter(t => t.id !== id)
  }

  const toggleComplete = (id) => {
    const task = tasks.value.find(t => t.id === id)
    if (task) {
      task.completed = !task.completed
    }
  }

  return {
    tasks,
    newTask,
    editingId,
    editText,
    addTask,
    startEdit,
    saveEdit,
    cancelEdit,
    deleteTask,
    toggleComplete
  }
}
