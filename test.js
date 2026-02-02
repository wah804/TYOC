const { sumOfArray, reverseString, findMax, purgeDuplicates } = require('./index.js');

// Test Runner
function runTests() {
  console.log('Running Tests...\n');
  let passed = 0;
  let failed = 0;

  function assert(condition, testName) {
    if (condition) {
      console.log(`PASS: ${testName}`);
      passed++;
    } else {
      console.error(`FAIL: ${testName}`);
      failed++;
    }
  }

  function assertEqual(actual, expected, testName) {
      // deep check for arrays, strict equality for others
      let condition = actual === expected;
      if (Array.isArray(actual) && Array.isArray(expected)) {
          condition = JSON.stringify(actual) === JSON.stringify(expected);
      }
      
      if (condition) {
          console.log(`PASS: ${testName}`);
          passed++;
      } else {
          console.error(`FAIL: ${testName}`);
          console.error(`   Expected: ${JSON.stringify(expected)}`);
          console.error(`   Actual:   ${JSON.stringify(actual)}`);
          failed++;
      }
  }

  // --- sumOfArray Tests ---
  console.log('\n--- sumOfArray ---');
  assertEqual(sumOfArray([1, 2, 3]), 6, 'array of numbers');
  assertEqual(sumOfArray([-1, 1]), 0, 'Negative numbers');
  assertEqual(sumOfArray([10]), 10, 'Single element');
  assertEqual(sumOfArray([]), 0, 'Empty array');
  assertEqual(sumOfArray(['1', '2', 3]), 6, 'Strings converted to numbers');
  assertEqual(sumOfArray([1, 'hello', 2]), 3, 'Mixed valid/invalid content');
  assertEqual(sumOfArray(null), 0, 'Null input');
  assertEqual(sumOfArray('not array'), 0, 'String input (not array)');

  // --- reverseString Tests ---
  console.log('\n--- reverseString ---');
  assertEqual(reverseString('hello'), 'olleh', 'Standard string');
  assertEqual(reverseString('Racecar'), 'racecaR', 'Case sensitivity preservation');
  assertEqual(reverseString('12345'), '54321', 'Numeric string');
  assertEqual(reverseString(''), '', 'Empty string');
  assertEqual(reverseString(123), '321', 'Number input (auto-convert)');
  assertEqual(reverseString(null), '', 'Null input implies empty string');
  assertEqual(reverseString(undefined), '', 'Undefined input implies empty string');

  // --- findMax Tests ---
  console.log('\n--- findMax ---');
  assertEqual(findMax([1, 5, 3]), 5, 'array');
  assertEqual(findMax([-10, -5, -20]), -5, 'Negative numbers');
  assertEqual(findMax([100]), 100, 'Single element');
  assertEqual(findMax([]), undefined, 'Empty array');
  assertEqual(findMax(['10', 5]), 10, 'Strings and numbers');
  assertEqual(findMax(['a', 'b']), undefined, 'No numbers in array');
  assertEqual(findMax(null), undefined, 'Null input');

  // --- purgeDuplicates Tests ---
  console.log('\n--- purgeDuplicates ---');
  assertEqual(purgeDuplicates([1, 2, 2, 3]), [1, 2, 3], 'Numbers with duplicates');
  assertEqual(purgeDuplicates(['a', 'b', 'a']), ['a', 'b'], 'Strings with duplicates');
  assertEqual(purgeDuplicates([1, '1']), [1, '1'], 'Mixed types are distinct');
  assertEqual(purgeDuplicates([]), [], 'Empty array');
  assertEqual(purgeDuplicates([1, 1, 1]), [1], 'All same values');
  assertEqual(purgeDuplicates(null), [], 'Null returns empty array');
  assertEqual(purgeDuplicates(123), [], 'Number input returns empty array');

  console.log(`\n\nTotal: ${passed + failed}`);
  console.log(`Passed: ${passed}`);
  console.log(`Failed: ${failed}`);
}

runTests();
