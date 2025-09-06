const toNum = (v: unknown): number => (typeof v === 'number' ? v : Number.parseFloat((v as any) ?? '0') || 0);

const trunc2 = (n: number) => Math.trunc(n * 100) / 100;

export { toNum, trunc2 };

export default { toNum, trunc2 };
