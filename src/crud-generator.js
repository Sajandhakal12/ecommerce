const { writeFile: _writeFile } = require('fs');
const { faker } = require('@faker-js/faker');

const templates = {
  /**
   * Creates a CRUD controller for a given model.
   * @param {{ name: string, capitalized: string }} options
   * @returns {string} The generated controller code.
   * @example
   * const { capitalize } = require('lodash');
   * const { writeFileSync } = require('fs');
   * const { controller } = require('./crud-generator');
   * const name = 'user';
   * const capitalized = capitalize(name);
   * const content = controller({ name, capitalized });
   * writeFileSync(`./src/controllers/${name}.controller.ts`, content);
   */
  controller: ({ name, capitalized }) =>
    `
      import { Request, Response } from 'express';
      const { status: httpStatus }  = require('http-status');
      const pick = require('../utils/pick');
      const ApiError = require('../utils/ApiError');
      const catchAsync = require('../utils/catchAsync');
      import ${name}Service from '../services/${name}.service';
      import { ILike } from 'typeorm';

      // const redisClient = require('../redis-client');
      // const invalidateCache = require('../utils/invalidateCache');
      
      const get${capitalized}s = catchAsync(async (req: Request, res: Response) => {
        const filter = pick(req.query, ["name"]);
        if (filter.name) {
          filter.name = ILike(\`%\${filter.name}%\`);
        } else delete filter.name;
      
        const options = pick(req.query, ["sortBy", "limit", "page"]);
        // const cacheKey = "${name}_filter_" + \`\${JSON.stringify(filter)}\` + "_options_" + \`\${JSON.stringify(options)}\`;
        // const cachedResult = await redisClient.get(cacheKey);
        // if (cachedResult) {
        //   const result = JSON.parse(cachedResult);
        //   res.send({ data: result, message: "${name} lists", cache:true});
        //   return;
        // }else{
          const result = await ${name}Service.get${capitalized}s(filter, options);
          // await redisClient.set(cacheKey, JSON.stringify(result), {EX: 60});
          res.send({ data: result, message: "${name} lists" });
        // }
      
      });
      
      const create${capitalized} = catchAsync(async (req: Request, res: Response) => {
        const ${name} = await ${name}Service.create${capitalized}({
          ...req.body,
          createdBy: req.user.id,
        });
        // invalidate cache
        // await invalidateCache("${name}_*");

        res.status(httpStatus.CREATED).send({ data: ${name}, message: "${name} created" });
      });
      
      const get${capitalized} = catchAsync(async (req: Request, res: Response) => {
        const ${name} = await ${name}Service.get${capitalized}ById(parseInt(req.params.id));
        if (!${name}) {
          throw new ApiError(httpStatus.NOT_FOUND, "${name} not found!");
        }
        res.send({ data: ${name}, message: "${name} detail" });
      });
      
      const update${capitalized} = catchAsync(async (req: Request, res: Response) => {
        const ${name} = await ${name}Service.update${capitalized}ById(parseInt(req.params.id), {
          ...req.body,
          updatedBy: req.user.id,
        });
        // invalidate cache
        // await invalidateCache("${name}_*");
        res.send({ data: ${name}, message: "${name} updated" });
      });
      
      const delete${capitalized} = catchAsync(async (req: Request, res: Response) => {
        await ${name}Service.delete${capitalized}ById(parseInt(req.params.id));
        // invalidate cache
        // await invalidateCache("${name}_*");
        res.status(httpStatus.NO_CONTENT).send();
      });
      
      module.exports = {
        get${capitalized}s,
        create${capitalized},
        get${capitalized},
        update${capitalized},
        delete${capitalized},
      };`,

  service: ({ name, capitalized }) => `
    const { status: httpStatus }  = require('http-status');
    import {${capitalized}} from '../entity';
    const ApiError = require('../utils/ApiError');
    import { I${capitalized}, I${capitalized}Update } from '../interfaces';
    import { AppDataSource } from '../db';
    import { ObjectLiteral } from 'typeorm';

    
    /**
     * Query for ${name}
     * @param {Object} filter - Mongo filter
     * @param {Object} options - Query options
     * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
     * @param {number} [options.limit] - Maximum number of results per page (default = 10)
     * @param {number} [options.page] - Current page (default = 1)
     * @returns {Promise<QueryResult>}
     */
    const get${capitalized}s = async (
        filter: object,
        options: { sortBy?: string; limit?: number; page?: number },
      ): Promise<{
        results: ObjectLiteral[];
        page: number;
        limit: number;
        totalPages: number;
        totalResults: number;
      }>=> {
        const ${name}Repository = AppDataSource.getRepository(${capitalized});
        const [${name}s, total] = await ${name}Repository.findAndCount({
          where: filter,
          order: options.sortBy ? { [options.sortBy]: options.sortBy.endsWith('DESC') ? 'DESC' : 'ASC' } : undefined,
          take: options.limit,
          skip: (options.page - 1) * options.limit,
        });
        return {
          results: ${name}s,
          page: options.page,
          limit: options.limit,
          totalPages: Math.ceil(total / options.limit),
          totalResults: total,
        };
    };
    
    /**
     * Create a ${capitalized}
     * @param {Object} ${name}Body
     * @returns {Promise<${capitalized}>}
     */
    const create${capitalized} = async (${name}Body: I${capitalized}): Promise<I${capitalized}> => {
        const userRepository = AppDataSource.getRepository(${capitalized});
        const ${name} = new ${capitalized}();
        Object.assign(${name}, ${name}Body);
        await userRepository.save(${name});
        return ${name};
    };
    
    /**
     * Get ${capitalized} by id
     * @param {ObjectId} id
     * @returns {Promise<${capitalized}>}
     */
    const get${capitalized}ById = async (id:number): Promise<${capitalized}> => {
        const ${name}Repository = AppDataSource.getRepository(${capitalized});
        const ${name} = await ${name}Repository.findOne({
          where: { id },
        });
        return ${name};
    };
    
    /**
     * Update ${capitalized} by id
     * @param {ObjectId} ${capitalized}Id
     * @param {Object} updateBody
     * @returns {Promise<${capitalized}>}
     */
    const update${capitalized}ById = async (${name}Id:number, updateBody: I${capitalized}Update): Promise<I${capitalized}> => {
        const ${name}Repository = AppDataSource.getRepository(${capitalized});
        const ${name} = await ${name}Repository.findOne({
          where: { id: ${name}Id },
        });
        if (!${name}) {
          throw new ApiError(httpStatus.NOT_FOUND, "${capitalized} not found!");
        }
        Object.assign(${name}, updateBody);
        const saved${name} = await ${name}Repository.save(${name});
        return saved${name};
    };
    
    /**
     * Delete ${name} by id
     * @param {ObjectId} ${name}Id
     * @returns {Promise<ANM>}
     */
    const delete${capitalized}ById = async (${name}Id:number) => {
        const ${name}Repository = AppDataSource.getRepository(${capitalized});
        const ${name} = await ${name}Repository.findOne({
          where: { id: ${name}Id },
        });
        if (!${name}) {
          throw new ApiError(httpStatus.NOT_FOUND, '${capitalized} not found');
        }
        await ${name}Repository.remove(${name});
        return ${name};
    };
    
    module.exports = {
      get${capitalized}s,
      create${capitalized},
      get${capitalized}ById,
      update${capitalized}ById,
      delete${capitalized}ById,
    };
    `,

  /**
   * Generates an Express router for CRUD operations on a given entity.
   *
   * @param {Object} options - Router configuration options.
   * @param {string} options.name - The name of the entity (in lowercase).
   * @param {string} options.capitalized - The capitalized name of the entity.
   * @param {Array} options.property - Array of properties to define Swagger schemas.
   *
   * @returns {string} The generated router code as a string.
   *
   * The generated router supports the following routes:
   * - `GET /`: Retrieve all entities, requires `getAll:<entity>` authorization.
   * - `POST /`: Create a new entity, requires `create:<entity>` authorization.
   * - `GET /:id`: Retrieve a specific entity by ID, requires `get:<entity>` authorization.
   * - `PATCH /:id`: Update a specific entity by ID, requires `update:<entity>` authorization.
   * - `DELETE /:id`: Delete a specific entity by ID, requires `delete:<entity>` authorization.
   *
   * Each route is equipped with validation and authentication middleware.
   * Swagger documentation is also generated for each route and entity property.
   */

  route: ({ name, capitalized, property }) => `
    const express = require('express');
    const auth = require('../../middlewares/auth');
    const validate = require('../../middlewares/validate');

    import ${name}Validation from "../../validations/${name}.validation";
    import ${name}Controller from "../../controllers/${name}.controller";
  
    const router = express.Router();
  
    router
      .route("/")
      .get(auth("getAll:${name}"), validate(${name}Validation.get${capitalized}s), ${name}Controller.get${capitalized}s)
      .post(
        auth("create:${name}"),
        validate(${name}Validation.create${capitalized}),
        ${name}Controller.create${capitalized}
      );
  
    router
      .route("/:id")
      .get(auth("get:${name}"), validate(${name}Validation.get${capitalized}), ${name}Controller.get${capitalized})
      .patch(
        auth("update:${name}"),
        validate(${name}Validation.update${capitalized}),
        ${name}Controller.update${capitalized}
      )
      .delete(
        auth("delete:${name}"),
        validate(${name}Validation.delete${capitalized}),
        ${name}Controller.delete${capitalized}
      );
  
    module.exports = router;


    ${property
      .map((pro) => {
        return `
      /**
 * @swagger
 * components:
 *   schemas:
 *     ${pro.schema}:
 *       type: object
 *       required:
${pro.required.map((r, i) => (i !== pro.required.length - 1 ? ` *               - ${r}\n` : ` *               - ${r}`)).join('')}
 *       properties:
${pro.property
  .map((p, i) =>
    i !== pro.property.length - 1
      ? ` *               ${p.property}:\n *                  ${p.type === 'object' ? `$ref: ${p.ref}` : `type: ${p.type}`}\n${p.type === 'array' ? ` *                  items:\n *                     $ref: ${p.ref}\n` : ''}`
      : ` *               ${p.property}:\n *                  ${p.type === 'object' ? `$ref: ${p.ref}` : `type: ${p.type}`}${p.type === 'array' ? `\n *                  items:\n *                     $ref: ${p.ref}` : ''}`,
  )
  .join('')}
 *       example:
${pro.property
  .map((p, i) =>
    i !== pro.property.length - 1
      ? ` *               ${p.property}: ${p.example}\n`
      : ` *               ${p.property}: ${p.example}`,
  )
  .join('')}
 */
 `;
      })
      .join('\n')}

  
    /**
   * @swagger
   * tags:
   *   name: ${capitalized}
   *   description: ${capitalized} management and retrieval
   */
  
  /**
   * @swagger
   * /${name}:
   *   post:
   *     summary: Create a ${name}
   *     description: Only admins can create other users.
   *     tags: [${capitalized}]
   *     security:
   *       - bearerAuth: []
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/${capitalized}'
   *     responses:
   *       "201":
   *         description: Created
   *         content:
   *           application/json:
   *             schema:
   *                $ref: '#/components/schemas/${capitalized}'
   *       "400":
   *         $ref: '#/components/responses/DuplicateEmail'
   *       "401":
   *         $ref: '#/components/responses/Unauthorized'
   *       "403":
   *         $ref: '#/components/responses/Forbidden'
   *
   *   get:
   *     summary: Get all ${name}
   *     description: Only admins can retrieve all ${name}.
   *     tags: [${capitalized}]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: query
   *         name: name
   *         schema:
   *           type: string
   *         description: User name
   *       - in: query
   *         name: sortBy
   *         schema:
   *           type: string
   *         description: sort by query in the form of field:desc/asc (ex. name:asc)
   *       - in: query
   *         name: limit
   *         schema:
   *           type: integer
   *           minimum: 1
   *         default: 10
   *         description: Maximum number of users
   *       - in: query
   *         name: page
   *         schema:
   *           type: integer
   *           minimum: 1
   *           default: 1
   *         description: Page number
   *     responses:
   *       "200":
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 results:
   *                   type: array
   *                   items:
   *                     $ref: '#/components/schemas/${capitalized}'
   *                 page:
   *                   type: integer
   *                   example: 1
   *                 limit:
   *                   type: integer
   *                   example: 10
   *                 totalPages:
   *                   type: integer
   *                   example: 1
   *                 totalResults:
   *                   type: integer
   *                   example: 1
   *       "401":
   *         $ref: '#/components/responses/Unauthorized'
   *       "403":
   *         $ref: '#/components/responses/Forbidden'
   */
  
  /**
   * @swagger
   * /${name}/{id}:
   *   get:
   *     summary: Get a ${name}
   *     description: ${name}.
   *     tags: [${capitalized}]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *         description: ${capitalized} id
   *     responses:
   *       "200":
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *                $ref: '#/components/schemas/${capitalized}'
   *       "401":
   *         $ref: '#/components/responses/Unauthorized'
   *       "403":
   *         $ref: '#/components/responses/Forbidden'
   *       "404":
   *         $ref: '#/components/responses/NotFound'
   *
   *   patch:
   *     summary: Update a ${name}
   *     description: ${name}.
   *     tags: [${capitalized}]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *         description: User id
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/${capitalized}'
   *     responses:
   *       "200":
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *                $ref: '#/components/schemas/${capitalized}'
   *       "400":
   *         $ref: '#/components/responses/DuplicateEmail'
   *       "401":
   *         $ref: '#/components/responses/Unauthorized'
   *       "403":
   *         $ref: '#/components/responses/Forbidden'
   *       "404":
   *         $ref: '#/components/responses/NotFound'
   *
   *   delete:
   *     summary: Delete a ${name}
   *     description: ${name}.
   *     tags: [${capitalized}]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *         description: User id
   *     responses:
   *       "200":
   *         description: No content
   *       "401":
   *         $ref: '#/components/responses/Unauthorized'
   *       "403":
   *         $ref: '#/components/responses/Forbidden'
   *       "404":
   *         $ref: '#/components/responses/NotFound'
   */
    `,

  validation: ({ capitalized, validationSchemaCreate, validationSchemaUpdate }) => `
    const Joi = require("joi");
  
    const get${capitalized}s = {
      query: Joi.object().keys({
        sortBy: Joi.string(),
        limit: Joi.number().integer(),
        page: Joi.number().integer(),
        name: Joi.string().allow(''),
      }),
    };
  
    const create${capitalized} = {
      body: Joi.object().keys(${JSON.stringify(validationSchemaCreate).replace(/"/g, '').replace(/\\/g, '')}),
    };
  
    const get${capitalized} = {
      params: Joi.object().keys({
        id: Joi.number().required(),
      }), 
    };
  
    const update${capitalized} = {
      params: Joi.object().keys({
        id: Joi.number().required(),
      }),
      body: Joi.object()
        .keys((${JSON.stringify(validationSchemaUpdate).replace(/"/g, '').replace(/\\/g, '')}))
        .min(1),
    };
  
    const delete${capitalized} = {
      params: Joi.object().keys({
        id: Joi.number().required(),
      }),
    };
  
    module.exports = {
      get${capitalized}s,
      create${capitalized},
      get${capitalized},
      update${capitalized},
      delete${capitalized},
    };
    `,
};

// const fileExists = (path) => (file) => existsSync(`${path}/${file}`);

/**
 * Writes a file to the given path.
 * @function
 * @param {string} path - The path to write the file to.
 * @param {string} file - The name of the file to write.
 * @param {string} content - The content of the file to write.
 * @returns {boolean} true if the file is written successfully, false otherwise.
 */
const writeToPath = (path) => (file, content) => {
  const filePath = `${path}/${file}`;

  _writeFile(filePath, content, (err) => {
    if (err) throw err;
    console.log('Created file: ', filePath);
    return true;
  });
};

const fakerType = {
  Number: (options = {}) => faker.number.int(options),
  String: (options = {}) => faker.lorem.word(options),
  Boolean: (options = {}) => faker.datatype.boolean(options),
  ObjectId: (options = {}) => faker.database.mongodbObjectId(options),
};

async function createFiles(path, name) {
  if (!name) {
    console.log('Name of Model is Required. Eg: npm crud user');
    return;
  }
  const files = {
    controller: `controllers/${name}.controller.ts`,
    service: `services/${name}.service.ts`,
    route: `routes/v1/${name}.route.ts`,
    validation: `validations/${name}.validation.ts`,
  };

  const capitalized = name.charAt(0).toUpperCase() + name.slice(1);

  // eslint-disable-next-line security/detect-non-literal-require, import/no-dynamic-require, global-require
  const sample = require(`./sample/${name}`);
  const validationSchemaCreate = {};
  const validationSchemaUpdate = {};
  const requiredField = [];
  const properties = [];

  Object.keys(sample).forEach((property) => {
    const { type, isRequired } = sample[property];
    if (isRequired) {
      requiredField.push(property);
    }
    switch (type) {
      case 'String':
      case 'Date':
        validationSchemaCreate[property] = isRequired ? 'Joi.string().required()' : 'Joi.string()';
        validationSchemaUpdate[property] = 'Joi.string()';
        properties.push({ property, type: 'string', example: fakerType[type]({}) });
        break;

      case 'Number':
        validationSchemaCreate[property] = isRequired ? 'Joi.number().required()' : 'Joi.number()';
        validationSchemaUpdate[property] = 'Joi.number()';
        properties.push({ property, type: 'number' });

        break;

      case 'Array':
        validationSchemaCreate[property] = isRequired ? 'Joi.array().required()' : 'Joi.array()';
        validationSchemaUpdate[property] = 'Joi.array()';
        properties.push({ property, type: 'array' });

        break;

      case 'Boolean':
        validationSchemaCreate[property] = isRequired ? 'Joi.boolean().required()' : 'Joi.boolean()';
        validationSchemaUpdate[property] = 'Joi.boolean()';
        properties.push({ property, type: 'boolean' });

        break;

      default:
        break;
    }
  });

  const writeFile = writeToPath(path);

  console.log(`Detected new file: ${name}, ${path}`);
  Object.entries(files).forEach(([type, fileName]) => {
    writeFile(
      fileName,
      templates[type]({
        name,
        capitalized,
        validationSchemaCreate,
        validationSchemaUpdate,
        property: [{ schema: capitalized, required: requiredField, property: properties }],
      }),
    );
  });
}

const arg = process.argv[2];

createFiles('./src', arg);
