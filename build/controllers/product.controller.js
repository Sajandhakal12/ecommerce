"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const typeorm_1 = require("typeorm");
const redis_client_1 = __importDefault(require("../redis-client"));
const product_service_1 = __importDefault(require("../services/product.service"));
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const invalidateCache_1 = __importDefault(require("../utils/invalidateCache"));
const pick_1 = __importDefault(require("../utils/pick"));
const getProducts = (0, catchAsync_1.default)(async (req, res) => {
    const filter = (0, pick_1.default)(req.query, [
        'name',
        'type',
        'variation',
        'category',
        'vendor',
        'brand',
        'maxPrice',
        'minPrice',
        'status',
    ]);
    // const where = [];
    // if (filter.status) {
    //   where.push({
    //     where: 'product.status = :status',
    //     data: {
    //       status: filter.status,
    //     },
    //   });
    //   delete filter.status;
    // }
    if (filter.name) {
        filter.name = (0, typeorm_1.ILike)(`%${filter.name}%`);
        // where.push({
        //   where: 'product.name ILIKE :name',
        //   data: {
        //     name: `%${filter.name}%`,
        //   },
        // });
    }
    else
        delete filter.name;
    if (filter.type === 'published') {
        filter.isPublished = true;
        // where.push({
        //   where: 'product.isPublished = :isPublished',
        //   data: {
        //     isPublished: true,
        //   },
        // });
        delete filter.type;
    }
    else if (filter.type === 'unpublished') {
        filter.isPublished = false;
        // where.push({
        //   where: 'product.isPublished = :isPublished',
        //   data: {
        //     isPublished: false,
        //   },
        // });
        delete filter.type;
    }
    if (filter.minPrice !== null && filter.minPrice !== undefined) {
        filter.salePrice = (0, typeorm_1.Raw)((alias) => `${alias} >= :minPrice`, { minPrice: filter.minPrice });
        // where.push({
        //   where: 'product.salePrice >= :minPrice',
        //   data: {
        //     minPrice: filter.minPrice,
        //   },
        // });
        delete filter.minPrice;
    }
    if (filter.maxPrice !== null && filter.maxPrice !== undefined) {
        filter.salePrice = (0, typeorm_1.Raw)((alias) => `${alias} <= :maxPrice`, { maxPrice: filter.maxPrice });
        // where.push({
        //   where: 'product.salePrice <= :maxPrice',
        //   data: {
        //     maxPrice: filter.maxPrice,
        //   },
        // });
        delete filter.maxPrice;
    }
    if (filter.category) {
        try {
            const category = JSON.parse(filter.category);
            if (category.length > 0) {
                filter.category = category.map((id) => ({ id }));
                // where.push({
                //   where: 'product.categoryId IN (:...categoryIds)',
                //   data: {
                //     categoryIds: category.map((id: number) => id),
                //   },
                // });
            }
            else
                delete filter.category;
        }
        catch (e) {
            delete filter.category;
        }
    }
    if (filter.brand) {
        try {
            const brand = JSON.parse(filter.brand);
            if (brand.length > 0) {
                filter.brand = (0, typeorm_1.In)(brand);
                // where.push({
                //   where: 'product.brandId IN (:...brandIds)',
                //   data: {
                //     brandIds: brand,
                //   },
                // });
            }
            else
                delete filter.brand;
        }
        catch (e) {
            delete filter.brand;
        }
    }
    if (filter.variation) {
        try {
            const variation = JSON.parse(filter.variation);
            if (variation.length > 0) {
                const conditions = variation
                    .map(({ attribute, value }) => `
      EXISTS (
        SELECT 1 FROM jsonb_array_elements(variation) AS varElem
        CROSS JOIN jsonb_array_elements(varElem->'options') AS optElem
        WHERE varElem->>'attribute' = '${attribute}'
        AND optElem->>'value' = '${value}'
      )
    `)
                    .join(' AND ');
                // where.push({
                //   where: conditions,
                //   data: {},
                // });
                filter.variation = (0, typeorm_1.Raw)(() => conditions);
            }
            else
                delete filter.variation;
        }
        catch (e) {
            delete filter.variation;
        }
    }
    // filter.where = where;
    const options = (0, pick_1.default)(req.query, ['sortBy', 'limit', 'page']);
    const cacheKey = 'product_filter_' + `${JSON.stringify(filter)}` + '_options_' + `${JSON.stringify(options)}`;
    const cachedResult = await redis_client_1.default.get(cacheKey);
    if (cachedResult) {
        const result = JSON.parse(cachedResult);
        res.send({ data: result, message: 'product lists', cache: true });
        return;
    }
    else {
        const user = req.query?.user ? parseInt(req.query.user) : 0;
        const result = await product_service_1.default.getProducts(filter, options, user);
        await redis_client_1.default.set(cacheKey, JSON.stringify(result), { EX: 60 });
        res.send({ data: result, message: 'product lists' });
    }
});
const createProduct = (0, catchAsync_1.default)(async (req, res) => {
    const body = {
        ...req.body,
    };
    if (body.category?.length) {
        body.category = body.category.map((id) => ({ id }));
    }
    if (body.brand) {
        body.brandId = body.brand;
        delete body.brand;
    }
    if (body.relatedProducts?.length) {
        body.relatedProducts = body.relatedProducts.map((id) => ({ id }));
    }
    const product = await product_service_1.default.createProduct({
        ...body,
        createdBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('product_*');
    res.status(http_status_1.status.CREATED).send({ data: product, message: 'product created' });
});
const getProduct = (0, catchAsync_1.default)(async (req, res) => {
    const product = await product_service_1.default.getProductById(parseInt(req.params.id), req.query?.user ? parseInt(req.query.user) : 0);
    if (!product) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'product not found!');
    }
    res.send({ data: product, message: 'product detail' });
});
const updateProduct = (0, catchAsync_1.default)(async (req, res) => {
    const body = {
        ...req.body,
    };
    if (body.category?.length) {
        body.category = body.category.map((id) => ({ id }));
    }
    if (body.brand) {
        body.brandId = body.brand;
        delete body.brand;
    }
    if (body.relatedProducts?.length) {
        body.relatedProducts = body.relatedProducts.map((id) => ({ id }));
    }
    const product = await product_service_1.default.updateProductById(parseInt(req.params.id), {
        ...body,
        updatedBy: req.user.id,
    });
    // invalidate cache
    await (0, invalidateCache_1.default)('product_*');
    res.send({ data: product, message: 'product updated' });
});
const deleteProduct = (0, catchAsync_1.default)(async (req, res) => {
    await product_service_1.default.deleteProductById(parseInt(req.params.id));
    // invalidate cache
    await (0, invalidateCache_1.default)('product_*');
    res.status(http_status_1.status.NO_CONTENT).send();
});
const topSelling = (0, catchAsync_1.default)(async (req, res) => {
    const products = await product_service_1.default.topSelling();
    res.send({ data: products, message: 'product list' });
});
exports.default = {
    getProducts,
    createProduct,
    getProduct,
    updateProduct,
    deleteProduct,
    topSelling,
};
//# sourceMappingURL=product.controller.js.map