// 1200 -> "1 200 DA"
export const formatPrice = (value) => {
  const n = Math.round(Number(value) || 0);
  return `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} DA`;
};