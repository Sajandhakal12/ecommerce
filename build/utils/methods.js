"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.trunc2 = exports.toNum = void 0;
const toNum = (v) => (typeof v === 'number' ? v : Number.parseFloat(v ?? '0') || 0);
exports.toNum = toNum;
const trunc2 = (n) => Math.trunc(n * 100) / 100;
exports.trunc2 = trunc2;
exports.default = { toNum, trunc2 };
//# sourceMappingURL=methods.js.map