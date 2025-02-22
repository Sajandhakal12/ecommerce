import { Product, User } from 'src/entity';

export enum PaymentGatewayType {
  ESEWA = 'ESEWA',
  CASH_ON_DELIVERY = 'CASH_ON_DELIVERY',
  FONEPAY = 'FONEPAY',
}

export enum OrderStatusType {
  PENDING = 'order-pending',
  PROCESSING = 'order-processing',
  COMPLETED = 'order-completed',
  CANCELLED = 'order-cancelled',
  REFUNDED = 'order-refunded',
  FAILED = 'order-failed',
  OUT_FOR_DELIVERY = 'order-out-for-delivery',
}

export enum PaymentStatusType {
  PENDING = 'payment-pending',
  PROCESSING = 'payment-processing',
  SUCCESS = 'payment-success',
  FAILED = 'payment-failed',
  REVERSAL = 'payment-reversal',
  CASH_ON_DELIVERY = 'payment-cash-on-delivery',
  CASH = 'payment-cash',
  AWAITING_FOR_APPROVAL = 'payment-awaiting-for-approval',
}

export interface IOrderStatus {
  id: number;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IOrder {
  id: number;
  customer: User;
  products: Product[];
  orderStatus: IOrderStatus[];
  paymentStatus: string;
  paymentGateway: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IOrderUpdate {
  orderStatus?: IOrderStatus[];
  paymentStatus?: string;
  paymentGateway?: string;
}
