'use strict';
function calculateQuote({ guests, itemRates = [], counters = 0, serviceRate = 0.08, taxRate = 0.05 }) {
  const count = Number(guests);
  if (!Number.isInteger(count) || count < 25 || count > 500) throw new Error('Guests must be an integer between 25 and 500');
  if (!Array.isArray(itemRates) || itemRates.some(rate => !Number.isFinite(Number(rate)) || Number(rate) < 0)) throw new Error('Menu rates must be non-negative numbers');
  const counterTotal = Number(counters);
  if (!Number.isFinite(counterTotal) || counterTotal < 0) throw new Error('Counter costs must be non-negative');
  const menuPerGuest = itemRates.reduce((sum, rate) => sum + Number(rate), 0);
  const basePerGuest = itemRates.length ? menuPerGuest : 450;
  const discountRate = count >= 200 ? 0.10 : count >= 100 ? 0.05 : 0;
  const discountPerGuest = basePerGuest * discountRate;
  const discountedFood = (basePerGuest - discountPerGuest) * count + counterTotal;
  const serviceFee = discountedFood * serviceRate;
  const tax = (discountedFood + serviceFee) * taxRate;
  const total = discountedFood + serviceFee + tax;
  return { guests: count, menuPerGuest: basePerGuest, discountRate, discountPerGuest, counterTotal, foodTotal: discountedFood, serviceFee, tax, total, perGuest: total / count };
}
module.exports = { calculateQuote };
