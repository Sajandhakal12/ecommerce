const { writeFile: _writeFile } = require('fs');
const { faker } = require('@faker-js/faker');

const templates = {
  service: ({ name, capitalized }) => `const { status: httpStatus } = require('http-status');
const ApiError = require('../utils/ApiError');
const paginate = require('../utils/paginate');
const prisma = require('../config/prisma');

/**
 * Query for ${name}
 * @param {Object} filter - Prisma filter object
 * @param {Object} options - Query options
 * @returns {Promise<Object>}
 */
const get${capitalized}s = async (filter, options) => {
  // If your paginate util is custom for Prisma:
  return paginate(prisma.${name}, filter, options);
};

/**
 * Create a ${capitalized}
 * @param {Object} body
 * @returns {Promise<Object>}
 */
const create${capitalized} = async (body) => {
  return prisma.${name}.create({
    data: body,
  });
};

/**
 * Get ${capitalized} by id
 * @param {number} id
 * @returns {Promise<Object>}
 */
const get${capitalized}ById = async (id) => {
  return prisma.${name}.findUnique({
    where: { id: Number(id) },
  });
};

/**
 * Update ${capitalized} by id
 */
const update${capitalized}ById = async (id, updateBody) => {
  const item = await get${capitalized}ById(id);
  if (!item) {
    throw new ApiError(httpStatus.NOT_FOUND, '${capitalized} not found!');
  }
  return prisma.${name}.update({
    where: { id: Number(id) },
    data: updateBody,
  });
};

/**
 * Delete ${capitalized} by id
 */
const delete${capitalized}ById = async (id) => {
  const item = await get${capitalized}ById(id);
  if (!item) {
    throw new ApiError(httpStatus.NOT_FOUND, '${capitalized} not found');
  }
  return prisma.${name}.delete({
    where: { id: Number(id) },
  });
};

module.exports = {
  get${capitalized}s,
  create${capitalized},
  get${capitalized}ById,
  update${capitalized}ById,
  delete${capitalized}ById,
};
`,

  controller: ({ name, capitalized }) => `const { status: httpStatus } = require('http-status');
const redisClient = require('../redis-client');
const ${name}Service = require('../services/${name}.service');
const ApiError = require('../utils/ApiError');
const catchAsync = require('../utils/catchAsync');
const invalidateCache = require('../utils/invalidateCache');
const pick = require('../utils/pick');

const get${capitalized}s = catchAsync(async (req, res) => {
  // Adjust filters based on Prisma syntax (contains/mode)
  const filter = pick(req.query, ['name']);
  if (filter.name) {
    filter.name = { contains: filter.name, mode: 'insensitive' };
  }

  const options = pick(req.query, ['sortBy', 'limit', 'page']);
  options.modelName = '${name}';
  const result = await ${name}Service.get${capitalized}s(filter, options);
  
  res.send({ data: result, message: '${name} lists' });
});

const create${capitalized} = catchAsync(async (req, res) => {
  const result = await ${name}Service.create${capitalized}({
    ...req.body,
    createdBy: req.user.id,
    updatedBy: req.user.id,
  });
  await invalidateCache('${name}_*');
  res.status(httpStatus.CREATED).send({ data: result, message: '${name} created' });
});

const get${capitalized} = catchAsync(async (req, res) => {
  const cacheKey = \`${name}_\${req.params.id}\`;
  
  // Try to get from cache first
  const cached = await redisClient.get(cacheKey);
  if (cached) {
    return res.send({ data: JSON.parse(cached), message: '${name} detail (cached)' });
  }
  
  const result = await ${name}Service.get${capitalized}ById(req.params.id);
  if (!result) {
    throw new ApiError(httpStatus.NOT_FOUND, '${name} not found!');
  }
  
  await redisClient.set(cacheKey, JSON.stringify(result), 'EX', 60);
  res.send({ data: result, message: '${name} detail' });
});

const update${capitalized} = catchAsync(async (req, res) => {
  const result = await ${name}Service.update${capitalized}ById(req.params.id, {
    ...req.body,
    updatedBy: req.user.id,
  });
  await invalidateCache('${name}_*');
  res.send({ data: result, message: '${name} updated' });
});

const delete${capitalized} = catchAsync(async (req, res) => {
  await ${name}Service.delete${capitalized}ById(req.params.id);
  await invalidateCache('${name}_*');
  res.status(httpStatus.NO_CONTENT).send();
});

module.exports = {
  get${capitalized}s,
  create${capitalized},
  get${capitalized},
  update${capitalized},
  delete${capitalized},
};
`,

  validation: ({ capitalized, validationSchemaCreate, validationSchemaUpdate }) => `const Joi = require('joi');

const get${capitalized}s = {
  query: Joi.object().keys({
    sortBy: Joi.string(),
    limit: Joi.number().integer(),
    page: Joi.number().integer(),
    name: Joi.string().allow(''),
  }),
};

const create${capitalized} = {
  body: Joi.object().keys({
    ${Object.entries(validationSchemaCreate)
      .map(([k, v]) => `${k}: ${v}`)
      .join(',\n    ')}
  }),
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
  body: Joi.object().keys({
    ${Object.entries(validationSchemaUpdate)
      .map(([k, v]) => `${k}: ${v}`)
      .join(',\n    ')}
  }).min(1),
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

  route: ({ name, capitalized, property }) => `const express = require('express');
const auth = require('../../middlewares/auth');
const validate = require('../../middlewares/validate');
const ${name}Validation = require('../../validations/${name}.validation');
const ${name}Controller = require('../../controllers/${name}.controller');

const router = express.Router();

router
  .route('/')
  .get(auth('getAll:${name}'), validate(${name}Validation.get${capitalized}s), ${name}Controller.get${capitalized}s)
  .post(
    auth('create:${name}'),
    validate(${name}Validation.create${capitalized}),
    ${name}Controller.create${capitalized}
  );

router
  .route('/:id')
  .get(auth('get:${name}'), validate(${name}Validation.get${capitalized}), ${name}Controller.get${capitalized})
  .patch(
    auth('update:${name}'),
    validate(${name}Validation.update${capitalized}),
    ${name}Controller.update${capitalized}
  )
  .delete(
    auth('delete:${name}'),
    validate(${name}Validation.delete${capitalized}),
    ${name}Controller.delete${capitalized}
  );

module.exports = router;
`,

  swagger: ({ name, capitalized, property }) => {
    const swaggerProperties = property
      .map((pro) => {
        const properties = pro.property
          .map((p) => {
            let prop = `*        ${p.property}:\n`;
            if (p.type === 'object' && p.ref) {
              prop += `*            $ref: '${p.ref}'`;
            } else if (p.type === 'array' && p.ref) {
              prop += `*          type: array\n`;
              prop += `*          items:\n`;
              prop += `*            $ref: '${p.ref}'`;
            } else {
              prop += `*          type: ${p.type}`;
              if (p.example !== undefined) {
                prop += `\n*          example: ${p.example}`;
              }
            }
            return prop;
          })
          .join('\n');

        return `
/**
 * @swagger
 * components:
 *   schemas:
 *     ${pro.schema}:
 *       type: object
 *       required:
${pro.required.map((r) => ` *         - ${r}`).join('\n')}
 *       properties:
${properties}
 */`;
      })
      .join('\n');

    return `${swaggerProperties}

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
 *     description: Create a new ${name}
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
 *         description: Bad Request
 *       "401":
 *         description: Unauthorized
 *       "403":
 *         description: Forbidden
 *
 *   get:
 *     summary: Get all ${name}
 *     description: Retrieve all ${name} with pagination
 *     tags: [${capitalized}]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *         description: ${name} name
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
 *         description: Maximum number of ${name}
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
 *         description: Unauthorized
 *       "403":
 *         description: Forbidden
 */

/**
 * @swagger
 * /${name}/{id}:
 *   get:
 *     summary: Get a ${name}
 *     description: Get a specific ${name} by ID
 *     tags: [${capitalized}]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ${capitalized} id
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/${capitalized}'
 *       "401":
 *         description: Unauthorized
 *       "403":
 *         description: Forbidden
 *       "404":
 *         description: Not Found
 *
 *   patch:
 *     summary: Update a ${name}
 *     description: Update a specific ${name}
 *     tags: [${capitalized}]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ${capitalized} id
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
 *         description: Bad Request
 *       "401":
 *         description: Unauthorized
 *       "403":
 *         description: Forbidden
 *       "404":
 *         description: Not Found
 *
 *   delete:
 *     summary: Delete a ${name}
 *     description: Delete a specific ${name}
 *     tags: [${capitalized}]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ${capitalized} id
 *     responses:
 *       "204":
 *         description: No Content
 *       "401":
 *         description: Unauthorized
 *       "403":
 *         description: Forbidden
 *       "404":
 *         description: Not Found
 */`;
  },
};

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
    if (err) {
      console.error('Error creating file:', filePath, err);
      throw err;
    }
    console.log('Created file:', filePath);
    return true;
  });
};

const fakerType = {
  Number: (options = {}) => faker.number.int(options),
  String: (options = {}) => faker.lorem.word(options),
  Boolean: (options = {}) => faker.datatype.boolean(options),
  ObjectId: (options = {}) => faker.database.mongodbObjectId(options),
  Date: (options = {}) => faker.date.recent(),
};

async function createFiles(path, name) {
  if (!name) {
    console.log('Name of Model is Required. Eg: npm run crud user');
    return;
  }

  const files = {
    controller: `controllers/${name}.controller.js`,
    service: `services/${name}.service.js`,
    route: `routes/v1/${name}.route.js`,
    validation: `validations/${name}.validation.js`,
    swagger: `docs/${name}.swagger.js`,
  };

  const capitalized = name.charAt(0).toUpperCase() + name.slice(1);

  let sample;
  try {
    // Try to load sample from local directory
    const fs = require('fs');
    const path = require('path');
    const samplePath = path.join(process.cwd(), 'src/sample', `${name}.js`);

    if (fs.existsSync(samplePath)) {
      sample = require(samplePath);
    } else {
      // Create default sample if file doesn't exist
      console.warn(`Sample file not found: ${samplePath}. Using default schema.`);
      sample = {
        name: { type: 'String', isRequired: true },
        email: { type: 'String', isRequired: true },
        isActive: { type: 'Boolean', isRequired: false, default: true },
      };
    }
  } catch (error) {
    console.error('Error loading sample:', error);
    // Create minimal default sample
    sample = {
      name: { type: 'String', isRequired: true },
      createdAt: { type: 'Date', isRequired: false },
    };
  }

  const validationSchemaCreate = {};
  const validationSchemaUpdate = {};
  const requiredField = [];
  const properties = [];

  Object.keys(sample).forEach((property) => {
    const field = sample[property];
    const type = field.type;
    const isRequired = field.isRequired || false;

    if (isRequired) {
      requiredField.push(property);
    }

    switch (type) {
      case 'String':
      case 'Date':
        validationSchemaCreate[property] = isRequired ? 'Joi.string().required()' : 'Joi.string()';
        validationSchemaUpdate[property] = 'Joi.string()';
        properties.push({
          property,
          type: 'string',
          example: field.example || fakerType[type]?.() || 'example',
        });
        break;

      case 'Number':
        validationSchemaCreate[property] = isRequired ? 'Joi.number().required()' : 'Joi.number()';
        validationSchemaUpdate[property] = 'Joi.number()';
        properties.push({
          property,
          type: 'number',
          example: field.example || fakerType.Number(),
        });
        break;

      case 'Array':
        validationSchemaCreate[property] = isRequired ? 'Joi.array().required()' : 'Joi.array()';
        validationSchemaUpdate[property] = 'Joi.array()';
        properties.push({
          property,
          type: 'array',
          ref: field.ref || '#/components/schemas/Item',
        });
        break;

      case 'Boolean':
        validationSchemaCreate[property] = isRequired ? 'Joi.boolean().required()' : 'Joi.boolean()';
        validationSchemaUpdate[property] = 'Joi.boolean()';
        properties.push({
          property,
          type: 'boolean',
          example: field.example || fakerType.Boolean(),
        });
        break;

      case 'ObjectId':
        validationSchemaCreate[property] = isRequired ? 'Joi.string().required()' : 'Joi.string()';
        validationSchemaUpdate[property] = 'Joi.string()';
        properties.push({
          property,
          type: 'string',
          example: field.example || fakerType.ObjectId(),
        });
        break;

      default:
        // Handle object types
        if (type === 'object' && field.ref) {
          validationSchemaCreate[property] = isRequired ? 'Joi.object().required()' : 'Joi.object()';
          validationSchemaUpdate[property] = 'Joi.object()';
          properties.push({
            property,
            type: 'object',
            ref: field.ref,
          });
        }
        break;
    }
  });

  const writeFile = writeToPath(path);

  console.log(`Generating CRUD files for: ${name}`);

  // Ensure directories exist
  const fs = require('fs');
  Object.values(files).forEach((fileName) => {
    const dir = fileName.split('/').slice(0, -1).join('/');
    if (dir && !fs.existsSync(`${path}/${dir}`)) {
      fs.mkdirSync(`${path}/${dir}`, { recursive: true });
    }
  });

  // Create files
  Object.entries(files).forEach(([type, fileName]) => {
    const templateData = {
      name,
      capitalized,
      validationSchemaCreate,
      validationSchemaUpdate,
      property: [
        {
          schema: capitalized,
          required: requiredField,
          property: properties,
        },
      ],
    };

    const content = type === 'swagger' ? templates.swagger(templateData) : templates[type](templateData);

    writeFile(fileName, content);
  });
}

const arg = process.argv[2];
createFiles('./src', arg);
