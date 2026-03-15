export function applyPhoneMask(value: string): string {
  const digits = value.replace(/\D/g, '')
  const capped = digits.slice(0, 11)

  if (capped.length <= 2) return capped
  if (capped.length <= 7) return `(${capped.slice(0, 2)}) ${capped.slice(2)}`
  if (capped.length <= 11)
    return `(${capped.slice(0, 2)}) ${capped.slice(2, 7)}-${capped.slice(7)}`
  return value
}
