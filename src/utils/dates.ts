export const daysUntilExpiry = (expiryDate: string): number => {
  const diffMs = new Date(expiryDate).getTime() - Date.now();
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
};

export const formatExpiry = (expiryDate: string): string => {
  const days = daysUntilExpiry(expiryDate);
  if (days < 0) return 'Expired';
  if (days === 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  return `In ${days} days`;
};
