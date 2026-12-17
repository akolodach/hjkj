function checkSequence(expected, actual) {
  if (!Array.isArray(expected) || !Array.isArray(actual)) return false;
  if (expected.length === 0 || expected.length !== actual.length) return false;
  return expected.every((value, index) => value === actual[index]);
}
