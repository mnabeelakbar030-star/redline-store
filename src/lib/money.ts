const formatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});
export const money = (cents: number) => {
  if (!Number.isSafeInteger(cents))
    throw new TypeError("Money must be safe integer cents");
  return formatter.format(cents / 100);
};
