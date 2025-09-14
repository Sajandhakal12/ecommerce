"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const entity_1 = require("../entity");
const db_1 = require("../db");
/**
 * Create a Config
 * @param {Object} configBody
 * @returns {Promise<Config>}
 */
const createConfig = async (configBody) => {
    const userRepository = db_1.AppDataSource.getRepository(entity_1.Config);
    let config = await getConfig();
    if (!config) {
        config = new entity_1.Config();
    }
    Object.assign(config, configBody);
    await userRepository.save(config);
    return config;
};
/**
 * Get Config by id
 * @returns {Promise<Config>}
 */
const getConfig = async () => {
    const configRepository = db_1.AppDataSource.getRepository(entity_1.Config);
    const config = await configRepository.findOne({
        where: {},
    });
    return config;
};
exports.default = {
    getConfig,
    createConfig,
};
//# sourceMappingURL=config.service.js.map