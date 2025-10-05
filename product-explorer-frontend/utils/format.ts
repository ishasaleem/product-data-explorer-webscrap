export function shortText(t: string, n = 120) {
  if (!t) return ''
  return t.length > n ? t.slice(0, n - 1) + '…' : t
}
