"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentStatusType = exports.OrderStatusType = exports.PaymentGatewayType = void 0;
var PaymentGatewayType;
(function (PaymentGatewayType) {
    PaymentGatewayType["ESEWA"] = "ESEWA";
    PaymentGatewayType["CASH_ON_DELIVERY"] = "CASH_ON_DELIVERY";
    PaymentGatewayType["FONEPAY"] = "FONEPAY";
})(PaymentGatewayType || (exports.PaymentGatewayType = PaymentGatewayType = {}));
var OrderStatusType;
(function (OrderStatusType) {
    OrderStatusType["PENDING"] = "order-pending";
    OrderStatusType["PROCESSING"] = "order-processing";
    OrderStatusType["COMPLETED"] = "order-completed";
    OrderStatusType["CANCELLED"] = "order-cancelled";
    OrderStatusType["REFUNDED"] = "order-refunded";
    OrderStatusType["FAILED"] = "order-failed";
    OrderStatusType["OUT_FOR_DELIVERY"] = "order-out-for-delivery";
})(OrderStatusType || (exports.OrderStatusType = OrderStatusType = {}));
var PaymentStatusType;
(function (PaymentStatusType) {
    PaymentStatusType["PENDING"] = "payment-pending";
    PaymentStatusType["PROCESSING"] = "payment-processing";
    PaymentStatusType["SUCCESS"] = "payment-success";
    PaymentStatusType["FAILED"] = "payment-failed";
    PaymentStatusType["REVERSAL"] = "payment-reversal";
    PaymentStatusType["CASH_ON_DELIVERY"] = "payment-cash-on-delivery";
    PaymentStatusType["CASH"] = "payment-cash";
    PaymentStatusType["AWAITING_FOR_APPROVAL"] = "payment-awaiting-for-approval";
})(PaymentStatusType || (exports.PaymentStatusType = PaymentStatusType = {}));
//# sourceMappingURL=IOrder.js.map