<template>
  <div class="dashboard">
    <h1>Welcome to Your Todo App</h1>
    <p class="subtitle">Stay organized and get things done!</p>

    <div class="add-task-section">
      <input 
        v-model="newTask" 
        @keyup.enter="addTask"
        placeholder="Enter a new task..."
        class="input task-input"
      />
      <button @click="addTask" class="btn btn-primary">Add Task</button>
    </div>

    <div class="tasks-container">
      <h2>Your Tasks</h2>
      <p class="drag-hint" v-if="tasks.length > 1">💡 Drag and drop tasks to prioritize them</p>
      <div v-if="tasks.length === 0" class="empty-state">
        <p>No tasks yet. Add one to get started!</p>
      </div>
      <ul v-else class="task-list">
        <li 
          v-for="(task, index) in tasks" 
          :key="task.id" 
          class="task-item"
          :class="{ dragging: draggedIndex === index, 'drag-over': dragOverIndex === index }"
          draggable="true"
          @dragstart="handleDragStart(index, $event)"
          @dragend="handleDragEnd"
          @dragover.prevent="handleDragOver(index)"
          @dragleave="handleDragLeave"
          @drop="handleDrop(index)"
        >
          <div class="drag-handle">⋮⋮</div>
          <div v-if="editingId !== task.id" class="task-view">
            <input 
              type="checkbox" 
              v-model="task.completed"
              class="task-checkbox"
            />
            <span :class="{ 'text-completed': task.completed }" class="task-text">
              {{ task.text }}
            </span>
            <div class="task-actions">
              <button @click="startEdit(task)" class="btn btn-sm btn-secondary">Edit</button>
              <button @click="deleteTask(task.id)" class="btn btn-sm btn-danger">Delete</button>
            </div>
          </div>
          <div v-else class="task-edit">
            <input 
              v-model="editText"
              @keyup.enter="saveEdit(task.id)"
              @keyup.esc="cancelEdit"
              class="input task-input-edit"
              ref="editInput"
            />
            <button @click="saveEdit(task.id)" class="btn btn-sm btn-primary">Save</button>
            <button @click="cancelEdit" class="btn btn-sm text-muted">Cancel</button>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
import { useTodos } from '@/composables/useTodos'
import { useDragDrop } from '@/composables/useDragDrop'
import { focusElement } from '@/utils/helpers'

export default {
  name: 'TodoDashboard',
  setup() {
    const {
      tasks,
      newTask,
      editingId,
      editText,
      addTask,
      startEdit: originalStartEdit,
      saveEdit,
      cancelEdit,
      deleteTask
    } = useTodos()

    const {
      draggedIndex,
      dragOverIndex,
      handleDragStart,
      handleDragEnd,
      handleDragOver,
      handleDragLeave,
      handleDrop
    } = useDragDrop(tasks)

    // Wrap startEdit to include focus logic
    const startEdit = (task) => {
      originalStartEdit(task)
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
      draggedIndex,
      dragOverIndex,
      handleDragStart,
      handleDragEnd,
      handleDragOver,
      handleDragLeave,
      handleDrop
    }
  },
  updated() {
    if (this.editingId !== null) {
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
