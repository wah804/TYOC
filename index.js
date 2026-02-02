/**
 * Sums all numbers in an array.
 * Handles non arrays, non-numeric elements (converts or ignores), and empty arrays.
 * @param {Array} arr - The input array.
 * @returns {number} - The sum of all numeric elements. Returns 0 if input is invalid or empty.
 */
function sumOfArray(arr) {
  if (!Array.isArray(arr)) {
    return 0; // Or treat as 0 sum for invalid input
  }

  let sum = 0;
  for (const item of arr) {
    const num = Number(item);
    if (!isNaN(num)) {
      sum += num;
    }
  }
  return sum;
}

/**
 * Reverses a string.
 * Handles non-string inputs by converting to string first.
 * @param {string} str - input string.
 * @returns {string} - reversed string.
 */
function reverseString(str) {
  if (typeof str !== 'string') {
    // If it's a number or other type, convert to string!
    if (str === null || str === undefined) {
      return '';
    }
    str = String(str);
  }
  
  return str.split('').reverse().join('');
}

/**
 * Finds the largest number in an array.
 * Handles empty arrays, non-array inputs, and mixed types.
 * @param {Array} arr - input array.
 * @returns {number|null} - null if no numbers found.
 */
function findMax(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    return undefined; // Usually undefined or null for "not found"
  }

  let max = -Infinity;
  let foundNumber = false;

  for (const item of arr) {
    const num = Number(item);
    if (!isNaN(num)) {
        if (num > max) {
            max = num;
        }
        foundNumber = true;
    }
  }

  return foundNumber ? max : undefined;
}

/**
 * Purges duplicate values from an array.
 * Handles non-array inputs.
 * @param {Array} arr - input array.
 * @returns {Array} - Array with duplicates removed.
 */
function purgeDuplicates(arr) {
  if (!Array.isArray(arr)) {
    return []; // Return empty array for invalid input
  }
  // Set maintains insertion order for primitives and references
  return [...new Set(arr)];
}

// Export for testing
module.exports = {
  sumOfArray,
  reverseString,
  findMax,
  purgeDuplicates
};
