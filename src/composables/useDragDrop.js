import { ref } from 'vue'

export function useDragDrop(items) {
  const draggedIndex = ref(null)
  const dragOverIndex = ref(null)

  const handleDragStart = (index, event) => {
    draggedIndex.value = index
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/html', event.target.innerHTML)
  }

  const handleDragEnd = () => {
    draggedIndex.value = null
    dragOverIndex.value = null
  }

  const handleDragOver = (index) => {
    if (draggedIndex.value !== null && draggedIndex.value !== index) {
      dragOverIndex.value = index
    }
  }

  const handleDragLeave = () => {
    dragOverIndex.value = null
  }

  const handleDrop = (dropIndex) => {
    if (draggedIndex.value !== null && draggedIndex.value !== dropIndex) {
      const draggedItem = items.value[draggedIndex.value]
      const newItems = [...items.value]
      newItems.splice(draggedIndex.value, 1)
      newItems.splice(dropIndex, 0, draggedItem)
      items.value = newItems
    }
    draggedIndex.value = null
    dragOverIndex.value = null
  }

  return {
    draggedIndex,
    dragOverIndex,
    handleDragStart,
    handleDragEnd,
    handleDragOver,
    handleDragLeave,
    handleDrop
  }
}
