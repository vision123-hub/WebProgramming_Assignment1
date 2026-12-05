export function assignmentPath(basePath, route = '') {
  const prefix = basePath ? `/${basePath}` : '';
  if (!route) return prefix ? `${prefix}/` : '/';
  return `${prefix}/${route}`;
}
