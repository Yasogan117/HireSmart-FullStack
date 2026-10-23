/**
 * Currency utility for HireSmart — Indian Rupee (INR ₹) formatting.
 * Uses JavaScript's standard Intl.NumberFormat with en-IN locale.
 */

export const formatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/**
 * Format a single numeric amount to Indian Rupees.
 * Example: formatINR(300000) => "₹3,00,000"
 */
export function formatINR(amount) {
  if (typeof amount !== 'number') return amount;
  return formatter.format(amount);
}

/**
 * Format a min-max salary range into standard Indian formatting.
 * Example: formatSalaryRange(300000, 800000, 'per year') => "₹3,00,000 - ₹8,00,000 per year"
 */
export function formatSalaryRange(min, max, period = 'per year') {
  if (typeof min === 'number' && typeof max === 'number') {
    return `${formatter.format(min)} - ${formatter.format(max)} ${period}`;
  }
  return `${min} - ${max} ${period}`;
}

export default formatter;
