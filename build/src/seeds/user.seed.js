"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeedUser1590519635402 = void 0;
const entity_1 = require("../entity");
const db_1 = require("../db");
class SeedUser1590519635402 {
    up(queryRunner) {
        return __awaiter(this, void 0, void 0, function* () {
            let user = new entity_1.User();
            const userRepository = db_1.AppDataSource.getRepository(entity_1.User);
            user.name = 'Walter Green';
            user.email = 'admin1@admin.com';
            user.password = 'password2';
            user.role = 'admin';
            yield userRepository.save(user);
        });
    }
    down(queryRunner) {
        return __awaiter(this, void 0, void 0, function* () {
            console.log('Not implemented');
        });
    }
}
exports.SeedUser1590519635402 = SeedUser1590519635402;
//# sourceMappingURL=user.seed.js.map