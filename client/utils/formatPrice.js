// export const formatPricePrecise = (price) => {
//   if (!price && price !== 0) return '0';
  
//   const num = Number(price);
  
//   if (isNaN(num)) return '0';
  
//   const absoluteNum = Math.abs(num);
  
//   if (absoluteNum < 1000) {
//     return num.toString();
//   }
  
//   if (absoluteNum < 100000) {
//     const value = num / 1000;
//     return value % 1 === 0 ? value + 'K' : value.toFixed(1) + 'K';
//   }
  
//   if (absoluteNum < 10000000) {
//     const value = num / 100000;
//     return value % 1 === 0 ? value + 'Lac' : value.toFixed(1) + 'Lac';
//   }
  
//   const value = num / 10000000;
//   return value % 1 === 0 ? value + 'Cr' : value.toFixed(1) + 'Cr';
// };

// // Version with currency symbol
// export const formatPriceWithSymbol = (price, symbol = '₹') => {
//   const formatted = formatPrice(price);
//   return `${symbol} ${formatted}`;
// };

// utils/priceFormatter.js

export const formatPrice = (price) => {
  if (!price && price !== 0) return '0';
  
  const num = Number(price);
  
  if (isNaN(num)) return '0';
  
  // Handle negative prices (if needed)
  const absoluteNum = Math.abs(num);
  
  if (absoluteNum < 1000) {
    return num.toString();
  }
  
  if (absoluteNum < 100000) {
    // Thousands (1K - 99K)
    return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  }
  
  if (absoluteNum < 10000000) {
    // Lakhs (1L - 99L)
    return (num / 100000).toFixed(1).replace(/\.0$/, '') + 'L';
  }
  
  // Crores (1Cr and above)
  return (num / 10000000).toFixed(1).replace(/\.0$/, '') + 'Cr';
};

// Alternative version with more precise formatting
export const formatPricePrecise = (price) => {
  if (!price && price !== 0) return '0';
  
  const num = Number(price);
  
  if (isNaN(num)) return '0';
  
  const absoluteNum = Math.abs(num);
  
  if (absoluteNum < 1000) {
    return num.toString();
  }
  
  if (absoluteNum < 100000) {
    const value = num / 1000;
    return value % 1 === 0 ? value + 'K' : value.toFixed(1) + 'K';
  }
  
  if (absoluteNum < 10000000) {
    const value = num / 100000;
    return value % 1 === 0 ? value + 'L' : value.toFixed(1) + 'L';
  }
  
  const value = num / 10000000;
  return value % 1 === 0 ? value + 'Cr' : value.toFixed(1) + 'Cr';
};

// Version with currency symbol
export const formatPriceWithSymbol = (price, symbol = '₹') => {
  const formatted = formatPrice(price);
  return `${symbol} ${formatted}`;
};