export interface ICoupon {
  id: number;
  code: string;
  discountAmount: number | null;
  discountPercentage: number | null;
  minPurchaseAmount: number;
  maxUsage: number;
  maxUsagePerUser: number;
  expiresAt: string | null;
}

export interface ICouponUpdate {
  code?: string;
  discountAmount?: number | null;
  discountPercentage?: number | null;
  minPurchaseAmount?: number;
  maxUsage?: number;
  maxUsagePerUser?: number;
  expiresAt?: string | null;
}
