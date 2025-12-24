const toNum = (v) => (typeof v === 'number' ? v : Number.parseFloat(v ?? '0') || 0);

const trunc2 = (n) => Math.trunc(n * 100) / 100;

module.exports = { toNum, trunc2 };
