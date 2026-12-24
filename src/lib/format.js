/** 8400 -> "$8,400" */
export function formatMoney(amount) {
  return `$${amount.toLocaleString('en-US')}`;
}
