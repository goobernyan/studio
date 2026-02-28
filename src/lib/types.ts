export type VoucherType = 'PERCENTAGE_DISCOUNT' | 'FIXED_AMOUNT';
export type VoucherStatus = 'ACTIVE' | 'EXPIRED' | 'USED' | 'INACTIVE';

export interface Voucher {
  id: string;
  code: string;
  type: VoucherType;
  value: number;
  status: VoucherStatus;
  creationDate: string;
  expiryDate: string;
  redemptionDate: string | null;
  usageLimit: number;
  usageCount: number;
  campaignName?: string;
}

export interface VoucherTemplate {
  name: string;
  type: VoucherType;
  value: number;
  expiryDate: string;
  usageLimit: number;
}