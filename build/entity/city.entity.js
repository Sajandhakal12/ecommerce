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
exports.City = exports.Province = void 0;
// city.entity.ts
const typeorm_1 = require("typeorm");
const area_entity_1 = require("./area.entity");
const coreEntity_entity_1 = require("./coreEntity.entity");
const order_entity_1 = require("./order.entity");
var Province;
(function (Province) {
    Province["KOSHI"] = "Koshi Province";
    Province["MADHESH"] = "Madhesh Province";
    Province["BAGMATI"] = "Bagmati Province";
    Province["GANDAKI"] = "Gandaki Province";
    Province["LUMBINI"] = "Lumbini Province";
    Province["KARNALI"] = "Karnali Province";
    Province["SUDURPASCHIM"] = "Sudurpashchim Province";
})(Province || (exports.Province = Province = {}));
let City = class City extends coreEntity_entity_1.CoreEntity {
};
exports.City = City;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], City.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], City.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => area_entity_1.Area, (area) => area.city),
    __metadata("design:type", Array)
], City.prototype, "areas", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: Province }),
    __metadata("design:type", String)
], City.prototype, "province", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => order_entity_1.Order, (order) => order.city),
    __metadata("design:type", Array)
], City.prototype, "orders", void 0);
exports.City = City = __decorate([
    (0, typeorm_1.Entity)()
], City);
//# sourceMappingURL=city.entity.js.map