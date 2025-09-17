import { status as httpStatus } from 'http-status';
import { In, ObjectLiteral } from 'typeorm';
import { AppDataSource } from '../db';
import { Product, Wishlist } from '../entity';
import { IProduct, IProductUpdate } from '../interfaces';
import ApiError from '../utils/ApiError';

/**
 * Query for product
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getProducts = async (
  filter: any,
  options: { sortBy?: string; limit?: number; page?: number; filterBY?: string },
  id?: number,
): Promise<{
  results: ObjectLiteral[];
  page: number;
  limit: number;
  totalPages: number;
  totalResults: number;
}> => {
  // const { sortBy, limit, page } = options;

  const productRepository = AppDataSource.getRepository(Product);
  const wishlistRepository = AppDataSource.getRepository(Wishlist);
  let order;
  if (options.sortBy) {
    const [key, orderOption] = options.sortBy.split(':');
    order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
  } else {
    order = { createdAt: 'DESC' } as any;
  }

  // Sort
  // if (sortBy) {
  //   const [sortField, sortOrder] = sortBy.split('_');
  //   queryBuilder = queryBuilder.orderBy(`product.${sortField}`, sortOrder.toUpperCase());
  // }

  // // Pagination
  // const pageNum = page ? parseInt(page, 10) : 1;
  // const pageSize = limit ? parseInt(limit, 10) : 10;
  // queryBuilder = queryBuilder.skip((pageNum - 1) * pageSize).take(pageSize);

  // let queryBuilder = productRepository.createQueryBuilder('product');

  // Filter
  // if (filter.where && filter.where.length > 0) {
  //   filter.where.forEach((condition: any) => {
  //     const { where, data } = condition;
  //     queryBuilder = queryBuilder.andWhere(where, data);
  //   });
  // }

  // queryBuilder = queryBuilder.leftJoinAndSelect('product.category', 'category');
  // queryBuilder = queryBuilder.leftJoinAndSelect('product.brand', 'brand');

  // if (sortBy) {
  //   const [sortField, sortOrder]: any = sortBy.split(':');
  //   queryBuilder = queryBuilder.orderBy(`product.${sortField}`, sortOrder.toUpperCase());
  // }

  // Pagination (limit and skip)
  // const skip = (page || 1 - 1) * limit;
  // const take = limit || 10;

  // queryBuilder = queryBuilder.take(take).skip(skip);
  // queryBuilder = queryBuilder.groupBy('product.id?');
  // queryBuilder = queryBuilder.addGroupBy('category.id');
  // queryBuilder = queryBuilder.addGroupBy('brand.id');

  // Execute the query
  // const [products, total] = await queryBuilder.getManyAndCount();

  const [products, total] = await productRepository.findAndCount({
    where: filter,
    order,
    take: options.limit,
    skip: (options.page - 1) * options.limit,
    relations: ['category', 'brand'],
  });

  let results: ObjectLiteral[] = [];

  if (id) {
    // fetch only this user's wishlist for these products
    const wishlistProducts = await wishlistRepository.find({
      where: {
        user: { id },
        product: In(products.map((p) => p.id)),
      },
      select: { product: { id: true } },
      relations: ['product'],
    });

    const wishlistProductIds = new Set(wishlistProducts.map((w) => w.product.id));

    results = products.map((product) => ({
      ...product,
      isInWishlist: wishlistProductIds.has(product.id),
      wishlistId: wishlistProductIds.has(product.id) ? wishlistProducts.find((w) => w.product.id === product.id)?.id : null,
    }));
  } else {
    results = products;
  }

  return {
    results: results,
    page: options.page,
    limit: options.limit,
    totalPages: Math.ceil(total / options.limit),
    totalResults: total,
  };
};

/**
 * Create a Product
 * @param {Object} productBody
 * @returns {Promise<Product>}
 */
const createProduct = async (productBody: IProduct): Promise<IProduct> => {
  const userRepository = AppDataSource.getRepository(Product);
  const product = new Product();
  Object.assign(product, productBody);
  await userRepository.save(product);
  return product;
};

/**
 * Get Product by id
 * @param {ObjectId} id
 * @returns {Promise<Product>}
 */
const getProductById = async (id: number, userId?: number): Promise<Product> => {
  const productRepository = AppDataSource.getRepository(Product);
  const wishlistRepository = AppDataSource.getRepository(Wishlist);

  const product = await productRepository.findOne({
    where: { id },
    relations: ['brand', 'category', 'relatedProducts', 'reviews', 'reviews.user', 'questions', 'questions.customer'],
  });

  let results: any = {
    ...product,
  };
  if (userId) {
    // fetch only this user's wishlist for these products
    const wishlistProducts = await wishlistRepository.find({
      where: {
        user: { id: userId },
        product: { id },
      },
    });
    if (product) {
      results.isInWishlist = wishlistProducts.length > 0;
      results.wishlistId = wishlistProducts.length > 0 ? wishlistProducts[0].id : null;
    }
  }

  return results;
};

/**
 * Update Product by id
 * @param {ObjectId} ProductId
 * @param {Object} updateBody
 * @returns {Promise<Product>}
 */
const updateProductById = async (productId: number, updateBody: IProductUpdate): Promise<IProduct> => {
  const productRepository = AppDataSource.getRepository(Product);
  const product = await productRepository.findOne({
    where: { id: productId },
  });
  if (!product) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Product not found!');
  }
  Object.assign(product, updateBody);

  const savedproduct = await productRepository.save(product);
  return savedproduct;
};

/**
 * Delete product by id
 * @param {ObjectId} productId
 * @returns {Promise<ANM>}
 */
const deleteProductById = async (productId: number) => {
  const productRepository = AppDataSource.getRepository(Product);
  const product = await productRepository.findOne({
    where: { id: productId },
    relations: ['brand', 'category', 'relatedProducts'],
  });
  if (!product) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Product not found');
  }
  await productRepository.remove(product);
  return product;
};

const topSelling = async () => {
  const productRepo = AppDataSource.getRepository(Product);

  return await productRepo
    .createQueryBuilder('product')
    .leftJoin('product.orderItems', 'item')
    .leftJoin('item.order', 'order') // ✅ join order from orderItems
    .leftJoin('order.orderStatus', 'status') // ✅ join orderStatus from order
    .select('product.id', 'id')
    .addSelect('product.name', 'name')
    .addSelect('product.averageRating', 'averageRating')
    .addSelect('product.image', 'image')
    .addSelect('product.price', 'price')
    .addSelect('product.quantity', 'quantity')
    .addSelect('product.salePrice', 'salePrice')
    .addSelect("COALESCE(SUM(CASE WHEN status.name = 'order-completed' THEN item.quantity ELSE 0 END), 0)", 'sold')
    .groupBy('product.id')
    .addGroupBy('product.name')
    .orderBy('sold', 'DESC')
    .limit(10)
    .getRawMany();
};

export default {
  getProducts,
  createProduct,
  getProductById,
  updateProductById,
  deleteProductById,
  topSelling,
};
