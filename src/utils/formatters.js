export const CURRENCY_MAP = {
  USD: { symbol: '$', rate: 1 },
  EUR: { symbol: '€', rate: 0.92 },
  GBP: { symbol: '£', rate: 0.79 },
  INR: { symbol: '₹', rate: 83.5 },
};

export const formatPrice = (amountInUSD, currencyCode = 'USD') => {
  const currency = CURRENCY_MAP[currencyCode] || CURRENCY_MAP.USD;
  const converted = amountInUSD * currency.rate;
  
  if (currencyCode === 'INR') {
    return `${currency.symbol}${Math.round(converted).toLocaleString('en-IN')}`;
  }
  
  return `${currency.symbol}${converted.toFixed(2)}`;
};

export const calculateDiscount = (originalPrice, discountedPrice) => {
  if (!originalPrice || originalPrice <= discountedPrice) return 0;
  return Math.round(((originalPrice - discountedPrice) / originalPrice) * 100);
};

export const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const generateOrderId = () => {
  const randomNum = Math.floor(100000 + Math.random() * 900000);
  return `ORD-#${randomNum}`;
};
