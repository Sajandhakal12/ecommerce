"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Order = void 0;
const typeorm_1 = require("typeorm");
const interfaces_1 = require("../interfaces");
const area_entity_1 = require("./area.entity"); // Import Area entity
const city_entity_1 = require("./city.entity"); // Import City entity
const coreEntity_entity_1 = require("./coreEntity.entity");
const orderItems_entity_1 = require("./orderItems.entity");
const orderStatus_entity_1 = require("./orderStatus.entity");
const user_entity_1 = require("./user.entity");
const vendors_entity_1 = require("./vendors.entity");
let Order = class Order extends coreEntity_entity_1.CoreEntity {
};
exports.Order = Order;
__decorate([
    (0, typeorm_1.Column)({ generated: 'uuid' }),
    __metadata("design:type", String)
], Order.prototype, "trackingNumber", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, (user) => user.orders, { onDelete: 'CASCADE' }),
    __metadata("design:type", user_entity_1.User)
], Order.prototype, "customer", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => orderStatus_entity_1.OrderStatus, (orderStatus) => orderStatus.order, { onDelete: 'CASCADE' }),
    __metadata("design:type", Array)
], Order.prototype, "orderStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: interfaces_1.PaymentStatusType, default: interfaces_1.PaymentStatusType.PENDING }),
    __metadata("design:type", String)
], Order.prototype, "paymentStatus", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Order.prototype, "amount", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Order.prototype, "paidTotal", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Order.prototype, "paymentId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: interfaces_1.PaymentGatewayType, default: interfaces_1.PaymentGatewayType.CASH_ON_DELIVERY }),
    __metadata("design:type", String)
], Order.prototype, "paymentGateway", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Number)
], Order.prototype, "coupon", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Number)
], Order.prototype, "shop", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true, default: 0 }),
    __metadata("design:type", Number)
], Order.prototype, "discount", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Number)
], Order.prototype, "deliveryFee", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => orderItems_entity_1.OrderItem, (orderItem) => orderItem.order, { cascade: true }),
    __metadata("design:type", Array)
], Order.prototype, "orderItems", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Order.prototype, "billingAddress", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Order.prototype, "fullName", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Order.prototype, "region", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Order.prototype, "phone", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => city_entity_1.City, (city) => city.orders, {
        onDelete: 'SET NULL',
        nullable: true,
        eager: true, // Optional: automatically load city relation
    }),
    __metadata("design:type", city_entity_1.City)
], Order.prototype, "city", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Order.prototype, "buildingNo", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => area_entity_1.Area, (area) => area.orders, {
        onDelete: 'SET NULL',
        nullable: true,
        eager: true, // Optional: automatically load area relation
    }),
    __metadata("design:type", area_entity_1.Area)
], Order.prototype, "area", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Order.prototype, "colony", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Order.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Order.prototype, "remark", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => vendors_entity_1.Vendor, (vendor) => vendor.orders, { onDelete: 'CASCADE' }),
    __metadata("design:type", vendors_entity_1.Vendor)
], Order.prototype, "vendor", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Order.prototype, "deliveryName", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Order.prototype, "deliveryManPhone", void 0);
exports.Order = Order = __decorate([
    (0, typeorm_1.Entity)('order')
], Order);
//# sourceMappingURL=order.entity.js.map