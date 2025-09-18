import { Request, Response } from 'express';
import { status as httpStatus } from 'http-status';
import { ILike, In, Raw } from 'typeorm';
import redisClient from '../redis-client';
import productService from '../services/product.service';
import ApiError from '../utils/ApiError';
import catchAsync from '../utils/catchAsync';
import invalidateCache from '../utils/invalidateCache';
import pick from '../utils/pick';

const getProducts = catchAsync(async (req: Request, res: Response) => {
  const filter = pick(req.query, [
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

  if (filter.name) {
    filter.name = ILike(`%${filter.name}%`);
  } else delete filter.name;

  if (filter.type === 'published') {
    filter.isPublished = true;

    delete filter.type;
  } else if (filter.type === 'unpublished') {
    filter.isPublished = false;

    delete filter.type;
  }

  if (filter.minPrice !== null && filter.minPrice !== undefined) {
    filter.salePrice = Raw((alias) => `${alias} >= :minPrice`, { minPrice: filter.minPrice });

    delete filter.minPrice;
  }

  if (filter.maxPrice !== null && filter.maxPrice !== undefined) {
    filter.salePrice = Raw((alias) => `${alias} <= :maxPrice`, { maxPrice: filter.maxPrice });

    delete filter.maxPrice;
  }

  if (filter.category) {
    try {
      const category = JSON.parse(filter.category);
      if (category.length > 0) {
        filter.category = category.map((id: number) => ({ id }));
      } else delete filter.category;
    } catch (e) {
      delete filter.category;
    }
  }

  if (filter.brand) {
    try {
      const brand = JSON.parse(filter.brand);
      if (brand.length > 0) {
        filter.brand = In(brand);
      } else delete filter.brand;
    } catch (e) {
      delete filter.brand;
    }
  }
  if (filter.variation) {
    try {
      // Parse if it's a string, otherwise use as-is
      const variationFilters = typeof filter.variation === 'string' ? JSON.parse(filter.variation) : filter.variation;

      if (Array.isArray(variationFilters) && variationFilters.length > 0) {
        // Build conditions for each attribute-value pair
        const conditions = variationFilters
          .map((filterItem, index) => {
            const { attribute, value } = filterItem;

            if (!attribute || !value) return null;

            // Safe parameterized condition
            return `
            EXISTS (
              SELECT 1 FROM jsonb_array_elements(variation) AS varElem
              CROSS JOIN jsonb_array_elements(varElem->'options') AS optElem
              WHERE varElem->>'attribute' = $${index * 2 + 1}
              AND optElem->>'value' = $${index * 2 + 2}
            )
          `;
          })
          .filter(Boolean)
          .join(' AND ');

        if (conditions) {
          // Extract parameters from filter items
          const parameters = variationFilters.flatMap((filterItem) => [filterItem.attribute, filterItem.value]);

          filter.variation = Raw(() => conditions, parameters);
        } else {
          delete filter.variation;
        }
      } else {
        delete filter.variation;
      }
    } catch (e) {
      console.error('Error parsing variation filter:', e);
      delete filter.variation;
    }
  }

  // filter.where = where;

  const options = pick(req.query, ['sortBy', 'limit', 'page']);
  const cacheKey = 'product_filter_' + `${JSON.stringify(filter)}` + '_options_' + `${JSON.stringify(options)}`;
  const cachedResult = await redisClient.get(cacheKey);
  if (cachedResult) {
    const result = JSON.parse(cachedResult);
    res.send({ data: result, message: 'product lists', cache: true });
    return;
  } else {
    const user: number = req.user?.id ? req.user.id : 0;

    const result = await productService.getProducts(filter, options, user);
    await redisClient.set(cacheKey, JSON.stringify(result), { EX: 60 });
    res.send({ data: result, message: 'product lists' });
  }
});

const createProduct = catchAsync(async (req: Request, res: Response) => {
  const body = {
    ...req.body,
  };
  if (body.category?.length) {
    body.category = body.category.map((id: number) => ({ id }));
  }
  if (body.brand) {
    body.brandId = body.brand;
    delete body.brand;
  }
  if (body.relatedProducts?.length) {
    body.relatedProducts = body.relatedProducts.map((id: number) => ({ id }));
  }
  const product = await productService.createProduct({
    ...body,
    createdBy: req.user.id,
  });
  // invalidate cache
  await invalidateCache('product_*');

  res.status(httpStatus.CREATED).send({ data: product, message: 'product created' });
});

const getProduct = catchAsync(async (req: Request, res: Response) => {
  const product = await productService.getProductById(parseInt(req.params.id), req.user?.id ? req.user.id : 0);
  if (!product) {
    throw new ApiError(httpStatus.NOT_FOUND, 'product not found!');
  }
  res.send({ data: product, message: 'product detail' });
});

const updateProduct = catchAsync(async (req: Request, res: Response) => {
  const body = {
    ...req.body,
  };
  if (body.category?.length) {
    body.category = body.category.map((id: number) => ({ id }));
  }
  if (body.brand) {
    body.brandId = body.brand;
    delete body.brand;
  }
  if (body.relatedProducts?.length) {
    body.relatedProducts = body.relatedProducts.map((id: number) => ({ id }));
  }
  const product = await productService.updateProductById(parseInt(req.params.id), {
    ...body,
    updatedBy: req.user.id,
  });
  // invalidate cache
  await invalidateCache('product_*');
  res.send({ data: product, message: 'product updated' });
});

const deleteProduct = catchAsync(async (req: Request, res: Response) => {
  await productService.deleteProductById(parseInt(req.params.id));
  // invalidate cache
  await invalidateCache('product_*');
  res.status(httpStatus.NO_CONTENT).send();
});

const topSelling = catchAsync(async (req: Request, res: Response) => {
  const products = await productService.topSelling();
  res.send({ data: products, message: 'product list' });
});

export default {
  getProducts,
  createProduct,
  getProduct,
  updateProduct,
  deleteProduct,
  topSelling,
};
