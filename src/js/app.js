export function orderByProps(obj, order) {
  const result = [];
  const processedKeys = [];

  for (const key of order) {
    if (key in obj) {
      result.push({ key, value: obj[key] });
      processedKeys.push(key);
    }
  }

  const remainingKeys = [];
  for (const key in obj) {
    if (!processedKeys.includes(key)) {
      remainingKeys.push(key);
    }
  }

  remainingKeys.sort();

  for (const key of remainingKeys) {
    result.push({ key, value: obj[key] });
  }

  return result;
}
