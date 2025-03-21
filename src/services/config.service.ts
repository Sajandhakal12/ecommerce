import { Config } from '../entity';
import { AppDataSource } from '../db';

/**
 * Create a Config
 * @param {Object} configBody
 * @returns {Promise<Config>}
 */
const createConfig = async (configBody: any): Promise<any> => {
  const userRepository = AppDataSource.getRepository(Config);
  let config = await getConfig();
  if (!config) {
    config = new Config();
  }
  Object.assign(config, configBody);
  await userRepository.save(config);
  return config;
};

/**
 * Get Config by id
 * @returns {Promise<Config>}
 */
const getConfig = async (): Promise<Config> => {
  const configRepository = AppDataSource.getRepository(Config);
  const config = await configRepository.findOne({
    where: {},
  });
  return config;
};

export default {
  getConfig,
  createConfig,
};
