import { mount } from '@vue/test-utils'
import TodoDashboard from '@/components/TodoDashboard.vue'

describe('TodoDashboard.vue', () => {
  describe('Component Rendering', () => {
    it('renders welcome message', () => {
      const wrapper = mount(TodoDashboard)
      expect(wrapper.find('h1').text()).toBe('Welcome to Your Todo App')
      expect(wrapper.find('.subtitle').text()).toBe('Stay organized and get things done!')
    })

    it('renders input field and add button', () => {
      const wrapper = mount(TodoDashboard)
      expect(wrapper.find('.task-input').exists()).toBe(true)
      expect(wrapper.find('.btn-add').exists()).toBe(true)
    })

    it('shows empty state when no tasks exist', () => {
      const wrapper = mount(TodoDashboard)
      expect(wrapper.find('.empty-state').exists()).toBe(true)
      expect(wrapper.find('.empty-state p').text()).toBe('No tasks yet. Add one to get started!')
    })

    it('hides empty state when tasks exist', async () => {
      const wrapper = mount(TodoDashboard)
      await wrapper.setData({ tasks: [{ id: 1, text: 'Test task', completed: false }] })
      expect(wrapper.find('.empty-state').exists()).toBe(false)
    })
  })

  describe('Adding Tasks', () => {
    it('adds a new task when add button is clicked', async () => {
      const wrapper = mount(TodoDashboard)
      const input = wrapper.find('.task-input')
      const addButton = wrapper.find('.btn-add')

      await input.setValue('New task')
      await addButton.trigger('click')

      expect(wrapper.vm.tasks.length).toBe(1)
      expect(wrapper.vm.tasks[0].text).toBe('New task')
      expect(wrapper.vm.tasks[0].completed).toBe(false)
    })

    it('adds a new task when Enter key is pressed', async () => {
      const wrapper = mount(TodoDashboard)
      const input = wrapper.find('.task-input')

      await input.setValue('Task via Enter')
      await input.trigger('keyup.enter')

      expect(wrapper.vm.tasks.length).toBe(1)
      expect(wrapper.vm.tasks[0].text).toBe('Task via Enter')
    })

    it('clears input field after adding task', async () => {
      const wrapper = mount(TodoDashboard)
      const input = wrapper.find('.task-input')

      await input.setValue('New task')
      await wrapper.find('.btn-add').trigger('click')

      expect(wrapper.vm.newTask).toBe('')
    })

    it('does not add empty tasks', async () => {
      const wrapper = mount(TodoDashboard)
      const input = wrapper.find('.task-input')

      await input.setValue('   ')
      await wrapper.find('.btn-add').trigger('click')

      expect(wrapper.vm.tasks.length).toBe(0)
    })

    it('trims whitespace from task text', async () => {
      const wrapper = mount(TodoDashboard)
      const input = wrapper.find('.task-input')

      await input.setValue('  Task with spaces  ')
      await wrapper.find('.btn-add').trigger('click')

      expect(wrapper.vm.tasks[0].text).toBe('Task with spaces')
    })
  })

  describe('Task Display', () => {
    it('displays all tasks in the list', async () => {
      const wrapper = mount(TodoDashboard)
      await wrapper.setData({
        tasks: [
          { id: 1, text: 'Task 1', completed: false },
          { id: 2, text: 'Task 2', completed: false },
          { id: 3, text: 'Task 3', completed: false }
        ]
      })

      const taskItems = wrapper.findAll('.task-item')
      expect(taskItems.length).toBe(3)
    })

    it('displays task text correctly', async () => {
      const wrapper = mount(TodoDashboard)
      await wrapper.setData({
        tasks: [{ id: 1, text: 'My test task', completed: false }]
      })

      expect(wrapper.find('.task-text').text()).toBe('My test task')
    })

    it('shows drag handle for each task', async () => {
      const wrapper = mount(TodoDashboard)
      await wrapper.setData({
        tasks: [{ id: 1, text: 'Task 1', completed: false }]
      })

      expect(wrapper.find('.drag-handle').exists()).toBe(true)
    })

    it('shows drag hint when multiple tasks exist', async () => {
      const wrapper = mount(TodoDashboard)
      await wrapper.setData({
        tasks: [
          { id: 1, text: 'Task 1', completed: false },
          { id: 2, text: 'Task 2', completed: false }
        ]
      })

      expect(wrapper.find('.drag-hint').exists()).toBe(true)
    })
  })

  describe('Completing Tasks', () => {
    it('toggles task completion status', async () => {
      const wrapper = mount(TodoDashboard)
      await wrapper.setData({
        tasks: [{ id: 1, text: 'Task 1', completed: false }]
      })

      const checkbox = wrapper.find('.task-checkbox')
      await checkbox.setValue(true)

      expect(wrapper.vm.tasks[0].completed).toBe(true)
    })

    it('applies completed class to completed tasks', async () => {
      const wrapper = mount(TodoDashboard)
      await wrapper.setData({
        tasks: [{ id: 1, text: 'Task 1', completed: true }]
      })

      expect(wrapper.find('.task-text').classes()).toContain('completed')
    })
  })

  describe('Editing Tasks', () => {
    it('enters edit mode when edit button is clicked', async () => {
      const wrapper = mount(TodoDashboard)
      await wrapper.setData({
        tasks: [{ id: 1, text: 'Original task', completed: false }]
      })

      await wrapper.find('.btn-edit').trigger('click')

      expect(wrapper.vm.editingId).toBe(1)
      expect(wrapper.vm.editText).toBe('Original task')
      expect(wrapper.find('.task-edit').exists()).toBe(true)
    })

    it('saves edited task when save button is clicked', async () => {
      const wrapper = mount(TodoDashboard)
      await wrapper.setData({
        tasks: [{ id: 1, text: 'Original task', completed: false }]
      })

      await wrapper.find('.btn-edit').trigger('click')
      await wrapper.find('.task-input-edit').setValue('Updated task')
      await wrapper.find('.btn-save').trigger('click')

      expect(wrapper.vm.tasks[0].text).toBe('Updated task')
      expect(wrapper.vm.editingId).toBe(null)
    })

    it('saves edited task when Enter key is pressed', async () => {
      const wrapper = mount(TodoDashboard)
      await wrapper.setData({
        tasks: [{ id: 1, text: 'Original task', completed: false }],
        editingId: 1,
        editText: 'Updated via Enter'
      })

      await wrapper.find('.task-input-edit').trigger('keyup.enter')

      expect(wrapper.vm.tasks[0].text).toBe('Updated via Enter')
    })

    it('cancels edit when cancel button is clicked', async () => {
      const wrapper = mount(TodoDashboard)
      await wrapper.setData({
        tasks: [{ id: 1, text: 'Original task', completed: false }]
      })

      await wrapper.find('.btn-edit').trigger('click')
      await wrapper.find('.task-input-edit').setValue('Changed text')
      await wrapper.find('.btn-cancel').trigger('click')

      expect(wrapper.vm.tasks[0].text).toBe('Original task')
      expect(wrapper.vm.editingId).toBe(null)
    })

    it('cancels edit when Escape key is pressed', async () => {
      const wrapper = mount(TodoDashboard)
      await wrapper.setData({
        tasks: [{ id: 1, text: 'Original task', completed: false }],
        editingId: 1,
        editText: 'Changed text'
      })

      await wrapper.find('.task-input-edit').trigger('keyup.esc')

      expect(wrapper.vm.tasks[0].text).toBe('Original task')
      expect(wrapper.vm.editingId).toBe(null)
    })

    it('does not save empty edited task', async () => {
      const wrapper = mount(TodoDashboard)
      await wrapper.setData({
        tasks: [{ id: 1, text: 'Original task', completed: false }],
        editingId: 1,
        editText: '   '
      })

      await wrapper.find('.task-input-edit').trigger('keyup.enter')

      expect(wrapper.vm.tasks[0].text).toBe('Original task')
    })
  })

  describe('Deleting Tasks', () => {
    it('deletes task when delete button is clicked', async () => {
      const wrapper = mount(TodoDashboard)
      await wrapper.setData({
        tasks: [
          { id: 1, text: 'Task 1', completed: false },
          { id: 2, text: 'Task 2', completed: false }
        ]
      })

      await wrapper.find('.btn-delete').trigger('click')

      expect(wrapper.vm.tasks.length).toBe(1)
      expect(wrapper.vm.tasks[0].id).toBe(2)
    })

    it('removes correct task from list', async () => {
      const wrapper = mount(TodoDashboard)
      await wrapper.setData({
        tasks: [
          { id: 1, text: 'Task 1', completed: false },
          { id: 2, text: 'Task 2', completed: false },
          { id: 3, text: 'Task 3', completed: false }
        ]
      })

      const deleteButtons = wrapper.findAll('.btn-delete')
      await deleteButtons[1].trigger('click')

      expect(wrapper.vm.tasks.length).toBe(2)
      expect(wrapper.vm.tasks.find(t => t.id === 2)).toBeUndefined()
    })
  })

  describe('Drag and Drop', () => {
    it('sets draggedIndex on drag start', async () => {
      const wrapper = mount(TodoDashboard)
      await wrapper.setData({
        tasks: [
          { id: 1, text: 'Task 1', completed: false },
          { id: 2, text: 'Task 2', completed: false }
        ]
      })

      const taskItem = wrapper.findAll('.task-item')[0]
      await taskItem.trigger('dragstart', {
        dataTransfer: { effectAllowed: '', setData: () => {} }
      })

      expect(wrapper.vm.draggedIndex).toBe(0)
    })

    it('clears draggedIndex on drag end', async () => {
      const wrapper = mount(TodoDashboard)
      await wrapper.setData({
        tasks: [{ id: 1, text: 'Task 1', completed: false }],
        draggedIndex: 0
      })

      await wrapper.find('.task-item').trigger('dragend')

      expect(wrapper.vm.draggedIndex).toBe(null)
    })

    it('reorders tasks on drop', async () => {
      const wrapper = mount(TodoDashboard)
      await wrapper.setData({
        tasks: [
          { id: 1, text: 'Task 1', completed: false },
          { id: 2, text: 'Task 2', completed: false },
          { id: 3, text: 'Task 3', completed: false }
        ],
        draggedIndex: 0
      })

      const taskItems = wrapper.findAll('.task-item')
      await taskItems[2].trigger('drop')

      expect(wrapper.vm.tasks[0].text).toBe('Task 2')
      expect(wrapper.vm.tasks[1].text).toBe('Task 3')
      expect(wrapper.vm.tasks[2].text).toBe('Task 1')
    })

    it('applies dragging class during drag', async () => {
      const wrapper = mount(TodoDashboard)
      await wrapper.setData({
        tasks: [{ id: 1, text: 'Task 1', completed: false }],
        draggedIndex: 0
      })

      expect(wrapper.find('.task-item').classes()).toContain('dragging')
    })
  })
})
