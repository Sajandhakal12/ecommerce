"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppDataSource = void 0;
require("reflect-metadata");
const typeorm_1 = require("typeorm");
// entity imports
const entity_1 = __importDefault(require("../entity"));
const config_1 = __importDefault(require("../config/config"));
const { postgres } = config_1.default;
exports.AppDataSource = new typeorm_1.DataSource({
    type: 'postgres',
    host: postgres.host,
    port: Number(postgres.port),
    username: postgres.username,
    password: postgres.password,
    database: postgres.database,
    synchronize: true,
    logging: false,
    entities: [...Object.values(entity_1.default)],
    // migrations: process.env.NODE_ENV === 'dev' ? ['src/migration/**/*.ts'] : ['build/src/seeds/**/*.js'],
    migrations: ['src/migration/**/*.ts'],
});
//# sourceMappingURL=index.js.map