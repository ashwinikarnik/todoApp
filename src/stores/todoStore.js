import { defineStore } from 'pinia'
import { generateId } from '@/utils/helpers'

export const useTodoStore = defineStore('todo', {
  state: () => ({
    tasks: [],
    editingId: null,
    editText: '',
    draggedIndex: null,
    dragOverIndex: null
  }),

  getters: {
    completedTasks: (state) => state.tasks.filter(task => task.completed),
    activeTasks: (state) => state.tasks.filter(task => !task.completed),
    taskCount: (state) => state.tasks.length,
    completedCount: (state) => state.tasks.filter(task => task.completed).length
  },

  actions: {
    addTask(text) {
      if (text.trim()) {
        this.tasks.push({
          id: generateId(),
          text: text.trim(),
          completed: false
        })
      }
    },

    deleteTask(id) {
      this.tasks = this.tasks.filter(t => t.id !== id)
    },

    toggleComplete(id) {
      const task = this.tasks.find(t => t.id === id)
      if (task) {
        task.completed = !task.completed
      }
    },

    startEdit(task) {
      this.editingId = task.id
      this.editText = task.text
    },

    saveEdit(id) {
      if (this.editText.trim()) {
        const task = this.tasks.find(t => t.id === id)
        if (task) {
          task.text = this.editText.trim()
        }
      }
      this.cancelEdit()
    },

    cancelEdit() {
      this.editingId = null
      this.editText = ''
    },

    setDraggedIndex(index) {
      this.draggedIndex = index
    },

    setDragOverIndex(index) {
      this.dragOverIndex = index
    },

    reorderTasks(fromIndex, toIndex) {
      if (fromIndex !== null && fromIndex !== toIndex) {
        const draggedTask = this.tasks[fromIndex]
        const newTasks = [...this.tasks]
        newTasks.splice(fromIndex, 1)
        newTasks.splice(toIndex, 0, draggedTask)
        this.tasks = newTasks
      }
      this.draggedIndex = null
      this.dragOverIndex = null
    },

    clearDragState() {
      this.draggedIndex = null
      this.dragOverIndex = null
    }
  }
})
