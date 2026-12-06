export function hasExactlyOneAffectedRow(rows) {
  if (!Array.isArray(rows) || rows.length !== 1) return false;
  const id = rows[0]?.id;
  return typeof id === 'string' && id.trim().length > 0;
}
