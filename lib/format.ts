export function formatCurrency(value: number, currency = "INR", locale = "en-IN") {
  try {
    return new Intl.NumberFormat(locale, { style: "currency", currency }).format(value)
  } catch {
    return `₹${value.toFixed(2)}`
  }
}
