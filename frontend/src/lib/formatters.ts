/**
 * Currency and metrics formatting helpers for Indian Rupee (INR) and percentages
 */

export function formatINR(value: number, decimals: number = 0): string {
  if (value === undefined || value === null || isNaN(value)) return '₹0';
  
  const [integerPart, decimalPart] = value.toFixed(decimals).split('.');
  
  // Format Indian numbering system: 3 digits, then groups of 2 digits
  let lastThree = integerPart.substring(integerPart.length - 3);
  const otherNumbers = integerPart.substring(0, integerPart.length - 3);
  if (otherNumbers !== '') {
    lastThree = ',' + lastThree;
  }
  const formattedInteger = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + lastThree;
  
  if (decimals > 0 && decimalPart) {
    return `₹${formattedInteger}.${decimalPart}`;
  }
  return `₹${formattedInteger}`;
}

/**
 * Format INR into concise Lakhs (L) or Crores (Cr) for charts and clean subheadings
 * e.g. 1972075 -> ₹19.7L, 3165051 -> ₹31.7L, 4637849.95 -> ₹46.4L
 */
export function formatINRLakhs(value: number, precision: number = 1): string {
  if (value === undefined || value === null || isNaN(value)) return '₹0L';
  
  if (value >= 10000000) {
    // 1 Crore = 10,000,000
    const cr = value / 10000000;
    return `₹${cr.toFixed(precision)}Cr`;
  }
  
  // 1 Lakh = 100,000
  const lakhs = value / 100000;
  return `₹${lakhs.toFixed(precision)}L`;
}

/**
 * Format plain numbers in Indian numbering system without currency symbol
 */
export function formatIndianNumber(value: number): string {
  if (value === undefined || value === null || isNaN(value)) return '0';
  return value.toLocaleString('en-IN');
}

/**
 * Format percentage with optional plus sign for positive uplifts
 */
export function formatPercent(value: number, showPlus: boolean = false, decimals: number = 1): string {
  if (value === undefined || value === null || isNaN(value)) return '0%';
  const prefix = showPlus && value > 0 ? '+' : '';
  return `${prefix}${value.toFixed(decimals)}%`;
}

/**
 * Format ROI multiple (e.g., 555x)
 */
export function formatROI(value: number): string {
  if (value === undefined || value === null || isNaN(value)) return '0x';
  return `${Math.round(value)}x`;
}
