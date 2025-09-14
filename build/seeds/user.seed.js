"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeedUser1590519635402 = void 0;
const db_1 = require("../db");
const entity_1 = require("../entity");
class SeedUser1590519635402 {
    async up(queryRunner) {
        let user = new entity_1.User();
        const userRepository = db_1.AppDataSource.getRepository(entity_1.User);
        user.name = 'Walter Green';
        user.email = 'admin1@admin.com';
        user.password = 'password2';
        user.role = 'admin';
        await userRepository.save(user);
    }
    async down(queryRunner) {
        console.log('Not implemented');
    }
}
exports.SeedUser1590519635402 = SeedUser1590519635402;
//# sourceMappingURL=user.seed.js.map