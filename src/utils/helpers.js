/**
 * Generates a unique ID based on timestamp and random number
 * @returns {number} - Unique ID
 */
export function generateId() {
  return Date.now() + Math.random()
}

/**
 * Trims whitespace from a string
 * @param {string} str - The string to trim
 * @returns {string} - Trimmed string
 */
export function trimString(str) {
  return typeof str === 'string' ? str.trim() : ''
}

/**
 * Focuses an element after Vue's next DOM update
 * @param {Function} nextTick - Vue's nextTick function
 * @param {Array} refs - Array of refs to focus
 * @param {number} index - Index of the ref to focus (default: 0)
 */
export function focusElement(nextTick, refs, index = 0) {
  nextTick(() => {
    const element = refs?.[index]
    if (element) {
      element.focus()
    }
  })
}
