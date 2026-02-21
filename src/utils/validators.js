/**
 * Validates if a string is not empty after trimming whitespace
 * @param {string} value - The string to validate
 * @returns {boolean} - True if valid, false otherwise
 */
export function isNotEmpty(value) {
  return typeof value === 'string' && value.trim().length > 0
}

/**
 * Validates if a task object has required properties
 * @param {object} task - The task object to validate
 * @returns {boolean} - True if valid, false otherwise
 */
export function isValidTask(task) {
  return (
    task &&
    typeof task === 'object' &&
    'id' in task &&
    'text' in task &&
    'completed' in task &&
    isNotEmpty(task.text)
  )
}
