<template>
  <div class="dashboard">
    <h1>Welcome to Your Todo App</h1>
    <p class="subtitle">Stay organized and get things done!</p>

    <div class="add-task-section">
      <input 
        v-model="newTask" 
        @keyup.enter="addTask"
        placeholder="Enter a new task..."
        class="task-input"
      />
      <button @click="addTask" class="btn-add">Add Task</button>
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
            <span :class="{ completed: task.completed }" class="task-text">
              {{ task.text }}
            </span>
            <div class="task-actions">
              <button @click="startEdit(task)" class="btn-edit">Edit</button>
              <button @click="deleteTask(task.id)" class="btn-delete">Delete</button>
            </div>
          </div>
          <div v-else class="task-edit">
            <input 
              v-model="editText"
              @keyup.enter="saveEdit(task.id)"
              @keyup.esc="cancelEdit"
              class="task-input-edit"
              ref="editInput"
            />
            <button @click="saveEdit(task.id)" class="btn-save">Save</button>
            <button @click="cancelEdit" class="btn-cancel">Cancel</button>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TodoDashboard',
  data() {
    return {
      newTask: '',
      editText: '',
      editingId: null,
      tasks: [],
      draggedIndex: null,
      dragOverIndex: null
    }
  },
  methods: {
    addTask() {
      if (this.newTask.trim()) {
        this.tasks.push({
          id: Date.now(),
          text: this.newTask.trim(),
          completed: false
        })
        this.newTask = ''
      }
    },
    startEdit(task) {
      this.editingId = task.id
      this.editText = task.text
      this.$nextTick(() => {
        const input = this.$refs.editInput?.[0]
        if (input) input.focus()
      })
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
    deleteTask(id) {
      this.tasks = this.tasks.filter(t => t.id !== id)
    },
    handleDragStart(index, event) {
      this.draggedIndex = index
      event.dataTransfer.effectAllowed = 'move'
      event.dataTransfer.setData('text/html', event.target.innerHTML)
    },
    handleDragEnd() {
      this.draggedIndex = null
      this.dragOverIndex = null
    },
    handleDragOver(index) {
      if (this.draggedIndex !== null && this.draggedIndex !== index) {
        this.dragOverIndex = index
      }
    },
    handleDragLeave() {
      this.dragOverIndex = null
    },
    handleDrop(dropIndex) {
      if (this.draggedIndex !== null && this.draggedIndex !== dropIndex) {
        const draggedTask = this.tasks[this.draggedIndex]
        const newTasks = [...this.tasks]
        newTasks.splice(this.draggedIndex, 1)
        newTasks.splice(dropIndex, 0, draggedTask)
        this.tasks = newTasks
      }
      this.draggedIndex = null
      this.dragOverIndex = null
    }
  }
}
</script>

<style scoped>
.dashboard {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

h1 {
  color: #2c3e50;
  margin-bottom: 10px;
}

.subtitle {
  color: #7f8c8d;
  font-size: 1.1em;
  margin-bottom: 30px;
}

.add-task-section {
  display: flex;
  gap: 10px;
  margin-bottom: 40px;
}

.task-input {
  flex: 1;
  padding: 12px 16px;
  font-size: 16px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  outline: none;
  transition: border-color 0.3s;
}

.task-input:focus {
  border-color: #42b983;
}

.btn-add {
  padding: 12px 24px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.btn-add:hover {
  background-color: #359268;
}

.tasks-container {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 12px;
}

.tasks-container h2 {
  margin-top: 0;
  color: #2c3e50;
}

.drag-hint {
  color: #7f8c8d;
  font-size: 0.9em;
  margin-bottom: 15px;
  font-style: italic;
}

.empty-state {
  text-align: center;
  padding: 40px;
  color: #95a5a6;
}

.task-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.task-item {
  background: white;
  padding: 16px;
  margin-bottom: 12px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: move;
  transition: all 0.3s;
  position: relative;
}

.task-item:hover {
  box-shadow: 0 4px 8px rgba(0,0,0,0.15);
}

.task-item.dragging {
  opacity: 0.5;
  transform: scale(0.98);
}

.task-item.drag-over {
  border-top: 3px solid #42b983;
  margin-top: 15px;
}

.drag-handle {
  color: #bdc3c7;
  font-size: 18px;
  cursor: grab;
  user-select: none;
  padding: 0 4px;
}

.drag-handle:active {
  cursor: grabbing;
}

.task-view {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
}

.task-checkbox {
  width: 20px;
  height: 20px;
  cursor: pointer;
}

.task-text {
  flex: 1;
  font-size: 16px;
  color: #2c3e50;
}

.task-text.completed {
  text-decoration: line-through;
  color: #95a5a6;
}

.task-actions {
  display: flex;
  gap: 8px;
}

.btn-edit, .btn-delete, .btn-save, .btn-cancel {
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: opacity 0.3s;
}

.btn-edit {
  background-color: #3498db;
  color: white;
}

.btn-edit:hover {
  opacity: 0.8;
}

.btn-delete {
  background-color: #e74c3c;
  color: white;
}

.btn-delete:hover {
  opacity: 0.8;
}

.task-edit {
  display: flex;
  gap: 8px;
  align-items: center;
  flex: 1;
}

.task-input-edit {
  flex: 1;
  padding: 8px 12px;
  font-size: 16px;
  border: 2px solid #42b983;
  border-radius: 6px;
  outline: none;
}

.btn-save {
  background-color: #42b983;
  color: white;
}

.btn-save:hover {
  opacity: 0.8;
}

.btn-cancel {
  background-color: #95a5a6;
  color: white;
}

.btn-cancel:hover {
  opacity: 0.8;
}
</style>
