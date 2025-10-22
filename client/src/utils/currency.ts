// Currency formatting utility for Indian Rupees
export const formatPrice = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
};

// Convert USD to INR (approximate conversion rate)
export const convertToINR = (usdAmount: number): number => {
  const conversionRate = 83; // 1 USD ≈ 83 INR (update as needed)
  return Math.round(usdAmount * conversionRate);
};

// Format Indian currency without symbol (for calculations)
export const formatPriceNumber = (amount: number): string => {
  return new Intl.NumberFormat('en-IN').format(amount);
};
