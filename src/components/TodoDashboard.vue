<template>
  <div class="dashboard">
    <h1>Welcome to Your Todo App</h1>
    <p class="subtitle">Stay organized and get things done!</p>

    <div class="add-task-section">
      <input 
        v-model="newTaskText" 
        @keyup.enter="handleAddTask"
        placeholder="Enter a new task..."
        class="input task-input"
      />
      <button @click="handleAddTask" class="btn btn-primary">Add Task</button>
    </div>

    <div class="tasks-container">
      <h2>Your Tasks</h2>
      <p class="drag-hint" v-if="todoStore.tasks.length > 1">💡 Drag and drop tasks to prioritize them</p>
      <div v-if="todoStore.tasks.length === 0" class="empty-state">
        <p>No tasks yet. Add one to get started!</p>
      </div>
      <ul v-else class="task-list">
        <li 
          v-for="(task, index) in todoStore.tasks" 
          :key="task.id" 
          class="task-item"
          :class="{ 
            dragging: todoStore.draggedIndex === index, 
            'drag-over': todoStore.dragOverIndex === index 
          }"
          draggable="true"
          @dragstart="handleDragStart(index, $event)"
          @dragend="handleDragEnd"
          @dragover.prevent="handleDragOver(index)"
          @dragleave="handleDragLeave"
          @drop="handleDrop(index)"
        >
          <div class="drag-handle">⋮⋮</div>
          <div v-if="todoStore.editingId !== task.id" class="task-view">
            <input 
              type="checkbox" 
              :checked="task.completed"
              @change="todoStore.toggleComplete(task.id)"
              class="task-checkbox"
            />
            <span :class="{ 'text-completed': task.completed }" class="task-text">
              {{ task.text }}
            </span>
            <div class="task-actions">
              <button @click="todoStore.startEdit(task)" class="btn btn-sm btn-secondary">Edit</button>
              <button @click="todoStore.deleteTask(task.id)" class="btn btn-sm btn-danger">Delete</button>
            </div>
          </div>
          <div v-else class="task-edit">
            <input 
              v-model="todoStore.editText"
              @keyup.enter="todoStore.saveEdit(task.id)"
              @keyup.esc="todoStore.cancelEdit"
              class="input task-input-edit"
              ref="editInput"
            />
            <button @click="todoStore.saveEdit(task.id)" class="btn btn-sm btn-primary">Save</button>
            <button @click="todoStore.cancelEdit" class="btn btn-sm text-muted">Cancel</button>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useTodoStore } from '@/stores/todoStore'
import { focusElement } from '@/utils/helpers'

export default {
  name: 'TodoDashboard',
  setup() {
    const todoStore = useTodoStore()
    const newTaskText = ref('')

    const handleAddTask = () => {
      todoStore.addTask(newTaskText.value)
      newTaskText.value = ''
    }

    const handleDragStart = (index, event) => {
      todoStore.setDraggedIndex(index)
      event.dataTransfer.effectAllowed = 'move'
      event.dataTransfer.setData('text/html', event.target.innerHTML)
    }

    const handleDragEnd = () => {
      todoStore.clearDragState()
    }

    const handleDragOver = (index) => {
      if (todoStore.draggedIndex !== null && todoStore.draggedIndex !== index) {
        todoStore.setDragOverIndex(index)
      }
    }

    const handleDragLeave = () => {
      todoStore.setDragOverIndex(null)
    }

    const handleDrop = (dropIndex) => {
      todoStore.reorderTasks(todoStore.draggedIndex, dropIndex)
    }

    return {
      todoStore,
      newTaskText,
      handleAddTask,
      handleDragStart,
      handleDragEnd,
      handleDragOver,
      handleDragLeave,
      handleDrop
    }
  },
  updated() {
    if (this.todoStore.editingId !== null) {
      focusElement(this.$nextTick, this.$refs.editInput, 0)
    }
  }
}
</script>

<style scoped>
.dashboard {
  max-width: 800px;
  margin: 0 auto;
  padding: var(--spacing-xl);
}

h1 {
  margin-bottom: var(--spacing-sm);
}

.subtitle {
  color: var(--color-text-light);
  font-size: var(--font-size-xl);
  margin-bottom: var(--spacing-3xl);
}

.add-task-section {
  display: flex;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-4xl);
}

.task-input {
  flex: 1;
}

.tasks-container {
  background: var(--color-background-light);
  padding: var(--spacing-xl);
  border-radius: var(--radius-lg);
}

.tasks-container h2 {
  margin-top: 0;
}

.drag-hint {
  color: var(--color-text-light);
  font-size: 0.9em;
  margin-bottom: var(--spacing-lg);
  font-style: italic;
}

.empty-state {
  text-align: center;
  padding: var(--spacing-4xl);
  color: var(--color-text-muted);
}

.task-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.task-item {
  background: var(--color-white);
  padding: var(--spacing-lg);
  margin-bottom: var(--spacing-md);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  cursor: move;
  transition: all var(--transition-normal);
  position: relative;
}

.task-item:hover {
  box-shadow: var(--shadow-md);
}

.task-item.dragging {
  opacity: 0.5;
  transform: scale(0.98);
}

.task-item.drag-over {
  border-top: 3px solid var(--color-primary);
  margin-top: 15px;
}

.drag-handle {
  color: #bdc3c7;
  font-size: var(--font-size-lg);
  cursor: grab;
  user-select: none;
  padding: 0 var(--spacing-xs);
}

.drag-handle:active {
  cursor: grabbing;
}

.task-view {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  flex: 1;
}

.task-checkbox {
  width: 20px;
  height: 20px;
  cursor: pointer;
}

.task-text {
  flex: 1;
  font-size: var(--font-size-base);
  color: var(--color-text);
}

.task-actions {
  display: flex;
  gap: var(--spacing-sm);
}

.task-edit {
  display: flex;
  gap: var(--spacing-sm);
  align-items: center;
  flex: 1;
}

.task-input-edit {
  flex: 1;
}
</style>
