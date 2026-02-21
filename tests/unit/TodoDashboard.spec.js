import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import TodoDashboard from '@/components/TodoDashboard.vue'

describe('TodoDashboard.vue', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('Component Rendering', () => {
    it('renders welcome message', () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      expect(wrapper.find('h1').text()).toBe('Welcome to Your Todo App')
      expect(wrapper.find('.subtitle').text()).toBe('Stay organized and get things done!')
    })

    it('renders input field and add button', () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      expect(wrapper.find('.task-input').exists()).toBe(true)
      expect(wrapper.find('.btn-primary').exists()).toBe(true)
    })

    it('shows empty state when no tasks exist', () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      expect(wrapper.find('.empty-state').exists()).toBe(true)
      expect(wrapper.find('.empty-state p').text()).toBe('No tasks yet. Add one to get started!')
    })

    it('hides empty state when tasks exist', async () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      const input = wrapper.find('.task-input')
      await input.setValue('Test task')
      await wrapper.find('.btn-primary').trigger('click')
      await wrapper.vm.$nextTick()
      expect(wrapper.find('.empty-state').exists()).toBe(false)
    })
  })

  describe('Adding Tasks', () => {
    it('adds a new task when add button is clicked', async () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      const input = wrapper.find('.task-input')
      const addButton = wrapper.find('.btn-primary')

      await input.setValue('New task')
      await addButton.trigger('click')
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.todoStore.tasks.length).toBe(1)
      expect(wrapper.vm.todoStore.tasks[0].text).toBe('New task')
      expect(wrapper.vm.todoStore.tasks[0].completed).toBe(false)
    })

    it('adds a new task when Enter key is pressed', async () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      const input = wrapper.find('.task-input')

      await input.setValue('Task via Enter')
      await input.trigger('keyup.enter')
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.todoStore.tasks.length).toBe(1)
      expect(wrapper.vm.todoStore.tasks[0].text).toBe('Task via Enter')
    })

    it('clears input field after adding task', async () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      const input = wrapper.find('.task-input')

      await input.setValue('New task')
      await wrapper.find('.btn-primary').trigger('click')
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.newTaskText).toBe('')
    })

    it('does not add empty tasks', async () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      const input = wrapper.find('.task-input')

      await input.setValue('   ')
      await wrapper.find('.btn-primary').trigger('click')
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.todoStore.tasks.length).toBe(0)
    })

    it('trims whitespace from task text', async () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      const input = wrapper.find('.task-input')

      await input.setValue('  Task with spaces  ')
      await wrapper.find('.btn-primary').trigger('click')
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.todoStore.tasks[0].text).toBe('Task with spaces')
    })
  })

  describe('Task Display', () => {
    it('displays all tasks in the list', async () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      const input = wrapper.find('.task-input')
      
      await input.setValue('Task 1')
      await wrapper.find('.btn-primary').trigger('click')
      await input.setValue('Task 2')
      await wrapper.find('.btn-primary').trigger('click')
      await input.setValue('Task 3')
      await wrapper.find('.btn-primary').trigger('click')
      await wrapper.vm.$nextTick()

      const taskItems = wrapper.findAll('.task-item')
      expect(taskItems.length).toBe(3)
    })

    it('displays task text correctly', async () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      const input = wrapper.find('.task-input')
      
      await input.setValue('My test task')
      await wrapper.find('.btn-primary').trigger('click')
      await wrapper.vm.$nextTick()

      expect(wrapper.find('.task-text').text()).toBe('My test task')
    })

    it('shows drag handle for each task', async () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      const input = wrapper.find('.task-input')
      
      await input.setValue('Task 1')
      await wrapper.find('.btn-primary').trigger('click')
      await wrapper.vm.$nextTick()

      expect(wrapper.find('.drag-handle').exists()).toBe(true)
    })

    it('shows drag hint when multiple tasks exist', async () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      const input = wrapper.find('.task-input')
      
      await input.setValue('Task 1')
      await wrapper.find('.btn-primary').trigger('click')
      await input.setValue('Task 2')
      await wrapper.find('.btn-primary').trigger('click')
      await wrapper.vm.$nextTick()

      expect(wrapper.find('.drag-hint').exists()).toBe(true)
    })
  })

  describe('Completing Tasks', () => {
    it('toggles task completion status', async () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      const input = wrapper.find('.task-input')
      
      await input.setValue('Task 1')
      await wrapper.find('.btn-primary').trigger('click')
      await wrapper.vm.$nextTick()

      const checkbox = wrapper.find('.task-checkbox')
      await checkbox.trigger('change')
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.todoStore.tasks[0].completed).toBe(true)
    })

    it('applies completed class to completed tasks', async () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      const input = wrapper.find('.task-input')
      
      await input.setValue('Task 1')
      await wrapper.find('.btn-primary').trigger('click')
      await wrapper.vm.$nextTick()

      const checkbox = wrapper.find('.task-checkbox')
      await checkbox.trigger('change')
      await wrapper.vm.$nextTick()

      expect(wrapper.find('.task-text').classes()).toContain('text-completed')
    })
  })

  describe('Editing Tasks', () => {
    it('enters edit mode when edit button is clicked', async () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      const input = wrapper.find('.task-input')
      
      await input.setValue('Original task')
      await wrapper.find('.btn-primary').trigger('click')
      await wrapper.vm.$nextTick()

      await wrapper.find('.btn-secondary').trigger('click')
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.todoStore.editingId).toBe(wrapper.vm.todoStore.tasks[0].id)
      expect(wrapper.vm.todoStore.editText).toBe('Original task')
      expect(wrapper.find('.task-edit').exists()).toBe(true)
    })

    it('saves edited task when save button is clicked', async () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      const input = wrapper.find('.task-input')
      
      await input.setValue('Original task')
      await wrapper.find('.btn-primary').trigger('click')
      await wrapper.vm.$nextTick()

      await wrapper.find('.btn-secondary').trigger('click')
      await wrapper.vm.$nextTick()
      
      await wrapper.find('.task-input-edit').setValue('Updated task')
      await wrapper.findAll('.btn-primary')[1].trigger('click')
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.todoStore.tasks[0].text).toBe('Updated task')
      expect(wrapper.vm.todoStore.editingId).toBe(null)
    })

    it('saves edited task when Enter key is pressed', async () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      const input = wrapper.find('.task-input')
      
      await input.setValue('Original task')
      await wrapper.find('.btn-primary').trigger('click')
      await wrapper.vm.$nextTick()

      await wrapper.find('.btn-secondary').trigger('click')
      await wrapper.vm.$nextTick()
      
      await wrapper.find('.task-input-edit').setValue('Updated via Enter')
      await wrapper.find('.task-input-edit').trigger('keyup.enter')
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.todoStore.tasks[0].text).toBe('Updated via Enter')
    })

    it('cancels edit when cancel button is clicked', async () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      const input = wrapper.find('.task-input')
      
      await input.setValue('Original task')
      await wrapper.find('.btn-primary').trigger('click')
      await wrapper.vm.$nextTick()

      await wrapper.find('.btn-secondary').trigger('click')
      await wrapper.vm.$nextTick()
      
      await wrapper.find('.task-input-edit').setValue('Changed text')
      const buttons = wrapper.findAll('.btn-sm')
      await buttons[buttons.length - 1].trigger('click')
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.todoStore.tasks[0].text).toBe('Original task')
      expect(wrapper.vm.todoStore.editingId).toBe(null)
    })

    it('cancels edit when Escape key is pressed', async () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      const input = wrapper.find('.task-input')
      
      await input.setValue('Original task')
      await wrapper.find('.btn-primary').trigger('click')
      await wrapper.vm.$nextTick()

      await wrapper.find('.btn-secondary').trigger('click')
      await wrapper.vm.$nextTick()
      
      await wrapper.find('.task-input-edit').setValue('Changed text')
      await wrapper.find('.task-input-edit').trigger('keyup.esc')
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.todoStore.tasks[0].text).toBe('Original task')
      expect(wrapper.vm.todoStore.editingId).toBe(null)
    })

    it('does not save empty edited task', async () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      const input = wrapper.find('.task-input')
      
      await input.setValue('Original task')
      await wrapper.find('.btn-primary').trigger('click')
      await wrapper.vm.$nextTick()

      await wrapper.find('.btn-secondary').trigger('click')
      await wrapper.vm.$nextTick()
      
      await wrapper.find('.task-input-edit').setValue('   ')
      await wrapper.find('.task-input-edit').trigger('keyup.enter')
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.todoStore.tasks[0].text).toBe('Original task')
    })
  })

  describe('Deleting Tasks', () => {
    it('deletes task when delete button is clicked', async () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      const input = wrapper.find('.task-input')
      
      await input.setValue('Task 1')
      await wrapper.find('.btn-primary').trigger('click')
      await input.setValue('Task 2')
      await wrapper.find('.btn-primary').trigger('click')
      await wrapper.vm.$nextTick()

      await wrapper.find('.btn-danger').trigger('click')
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.todoStore.tasks.length).toBe(1)
    })

    it('removes correct task from list', async () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      const input = wrapper.find('.task-input')
      
      await input.setValue('Task 1')
      await wrapper.find('.btn-primary').trigger('click')
      await input.setValue('Task 2')
      await wrapper.find('.btn-primary').trigger('click')
      await input.setValue('Task 3')
      await wrapper.find('.btn-primary').trigger('click')
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.todoStore.tasks.length).toBe(3)
      const task2Id = wrapper.vm.todoStore.tasks[1].id
      const deleteButtons = wrapper.findAll('.btn-danger')
      expect(deleteButtons.length).toBe(3)
      
      await deleteButtons[1].trigger('click')
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.todoStore.tasks.length).toBe(2)
      expect(wrapper.vm.todoStore.tasks.find(t => t.id === task2Id)).toBeUndefined()
    })
  })

  describe('Drag and Drop', () => {
    it('sets draggedIndex on drag start', async () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      const input = wrapper.find('.task-input')
      
      await input.setValue('Task 1')
      await wrapper.find('.btn-primary').trigger('click')
      await input.setValue('Task 2')
      await wrapper.find('.btn-primary').trigger('click')
      await wrapper.vm.$nextTick()

      const taskItem = wrapper.findAll('.task-item')[0]
      await taskItem.trigger('dragstart', {
        dataTransfer: { effectAllowed: '', setData: () => {} }
      })
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.todoStore.draggedIndex).toBe(0)
    })

    it('clears draggedIndex on drag end', async () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      const input = wrapper.find('.task-input')
      
      await input.setValue('Task 1')
      await wrapper.find('.btn-primary').trigger('click')
      await wrapper.vm.$nextTick()

      const taskItem = wrapper.find('.task-item')
      await taskItem.trigger('dragstart', {
        dataTransfer: { effectAllowed: '', setData: () => {} }
      })
      await taskItem.trigger('dragend')
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.todoStore.draggedIndex).toBe(null)
    })

    it('reorders tasks on drop', async () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      const input = wrapper.find('.task-input')
      
      await input.setValue('Task 1')
      await wrapper.find('.btn-primary').trigger('click')
      await input.setValue('Task 2')
      await wrapper.find('.btn-primary').trigger('click')
      await input.setValue('Task 3')
      await wrapper.find('.btn-primary').trigger('click')
      await wrapper.vm.$nextTick()

      const taskItems = wrapper.findAll('.task-item')
      await taskItems[0].trigger('dragstart', {
        dataTransfer: { effectAllowed: '', setData: () => {} }
      })
      await taskItems[2].trigger('drop')
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.todoStore.tasks[0].text).toBe('Task 2')
      expect(wrapper.vm.todoStore.tasks[1].text).toBe('Task 3')
      expect(wrapper.vm.todoStore.tasks[2].text).toBe('Task 1')
    })

    it('applies dragging class during drag', async () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      const input = wrapper.find('.task-input')
      
      await input.setValue('Task 1')
      await wrapper.find('.btn-primary').trigger('click')
      await wrapper.vm.$nextTick()

      const taskItem = wrapper.find('.task-item')
      await taskItem.trigger('dragstart', {
        dataTransfer: { effectAllowed: '', setData: () => {} }
      })
      await wrapper.vm.$nextTick()

      expect(wrapper.find('.task-item').classes()).toContain('dragging')
    })
  })

  describe('Pinia Store Getters', () => {
    it('calculates completed tasks correctly', async () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      const input = wrapper.find('.task-input')
      
      await input.setValue('Task 1')
      await wrapper.find('.btn-primary').trigger('click')
      await input.setValue('Task 2')
      await wrapper.find('.btn-primary').trigger('click')
      await wrapper.vm.$nextTick()

      const checkbox = wrapper.find('.task-checkbox')
      await checkbox.trigger('change')
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.todoStore.completedCount).toBe(1)
      expect(wrapper.vm.todoStore.completedTasks.length).toBe(1)
    })

    it('calculates active tasks correctly', async () => {
      const wrapper = mount(TodoDashboard, {
        global: {
          plugins: [createPinia()]
        }
      })
      const input = wrapper.find('.task-input')
      
      await input.setValue('Task 1')
      await wrapper.find('.btn-primary').trigger('click')
      await input.setValue('Task 2')
      await wrapper.find('.btn-primary').trigger('click')
      await wrapper.vm.$nextTick()

      const checkbox = wrapper.find('.task-checkbox')
      await checkbox.trigger('change')
      await wrapper.vm.$nextTick()

      expect(wrapper.vm.todoStore.activeTasks.length).toBe(1)
    })
  })
})
