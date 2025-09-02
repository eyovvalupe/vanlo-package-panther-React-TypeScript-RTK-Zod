// Recursively convert camelCase keys to snake_case
export function deepCamelToSnake<F, T>(obj: F): T {
  if (Array.isArray(obj)) {
    return obj.map(deepCamelToSnake);
  } else if (obj && typeof obj === 'object') {
    return Object.fromEntries(
      Object.entries(obj).map(([k, v]) => [
        k.replace(/([A-Z])/g, '_$1').toLowerCase(),
        deepCamelToSnake(v)
      ])
    );
  }
  return obj;
}

// Recursively convert snake_case keys to camelCase
export function deepSnakeToCamel<F, T>(obj: F): T {
  if (Array.isArray(obj)) {
    return obj.map(deepSnakeToCamel);
  } else if (obj && typeof obj === 'object') {
    return Object.fromEntries(
      Object.entries(obj).map(([k, v]) => [
        k.replace(/_([a-z])/g, (_, g) => g.toUpperCase()),
        deepSnakeToCamel(v)
      ])
    );
  }
  return obj;
}
