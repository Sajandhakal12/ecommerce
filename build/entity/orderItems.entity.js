'use strict';
var __decorate =
  (this && this.__decorate) ||
  function (decorators, target, key, desc) {
    var c = arguments.length,
      r = c < 3 ? target : desc === null ? (desc = Object.getOwnPropertyDescriptor(target, key)) : desc,
      d;
    if (typeof Reflect === 'object' && typeof Reflect.decorate === 'function')
      r = Reflect.decorate(decorators, target, key, desc);
    else
      for (var i = decorators.length - 1; i >= 0; i--)
        if ((d = decorators[i])) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return (c > 3 && r && Object.defineProperty(target, key, r), r);
  };
var __metadata =
  (this && this.__metadata) ||
  function (k, v) {
    if (typeof Reflect === 'object' && typeof Reflect.metadata === 'function') return Reflect.metadata(k, v);
  };
Object.defineProperty(exports, '__esModule', { value: true });
exports.OrderItem = void 0;
const typeorm_1 = require('typeorm');
const coreEntity_entity_1 = require('./coreEntity.entity');
const product_entity_1 = require('./product.entity');
const order_entity_1 = require('./order.entity');
let OrderItem = class OrderItem extends coreEntity_entity_1.CoreEntity {};
exports.OrderItem = OrderItem;
__decorate(
  [
    (0, typeorm_1.ManyToOne)(
      () => order_entity_1.Order,
      (order) => order.orderItems,
      { onDelete: 'CASCADE' },
    ),
    (0, typeorm_1.JoinColumn)({ name: 'order_id' }),
    __metadata('design:type', Number),
  ],
  OrderItem.prototype,
  'order',
  void 0,
);
__decorate(
  [
    (0, typeorm_1.ManyToOne)(
      () => product_entity_1.Product,
      (product) => product.orderItems,
      { onDelete: 'CASCADE' },
    ),
    (0, typeorm_1.JoinColumn)({ name: 'product_id' }),
    __metadata('design:type', product_entity_1.Product),
  ],
  OrderItem.prototype,
  'product',
  void 0,
);
__decorate(
  [(0, typeorm_1.Column)({ type: 'integer', default: 1 }), __metadata('design:type', Number)],
  OrderItem.prototype,
  'quantity',
  void 0,
);
__decorate(
  [(0, typeorm_1.Column)({ type: 'jsonb', nullable: true }), __metadata('design:type', Object)],
  OrderItem.prototype,
  'variation',
  void 0,
);
__decorate(
  [(0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2 }), __metadata('design:type', Number)],
  OrderItem.prototype,
  'unitPrice',
  void 0,
);
__decorate(
  [(0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2 }), __metadata('design:type', Number)],
  OrderItem.prototype,
  'total',
  void 0,
);
exports.OrderItem = OrderItem = __decorate([(0, typeorm_1.Entity)('order_item')], OrderItem);
//# sourceMappingURL=orderItems.entity.js.map
