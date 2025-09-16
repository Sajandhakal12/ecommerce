import { status as httpStatus } from 'http-status';
import { ObjectLiteral } from 'typeorm';
import { AppDataSource } from '../db';
import { Cart, CartItem, Product } from '../entity';
import { ICartCreate, ICartUpdate } from '../interfaces';
import ApiError from '../utils/ApiError';

/**
 * Query for cart
 * @param {Object} filter - Mongo filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */
const getCarts = async (
  filter: object,
  options: { sortBy?: string; limit?: number; page?: number },
): Promise<{
  results: ObjectLiteral[];
  page: number;
  limit: number;
  totalPages: number;
  totalResults: number;
}> => {
  const cartRepository = AppDataSource.getRepository(Cart);
  let order;
  if (options.sortBy) {
    const [key, orderOption] = options.sortBy.split(':');
    order = { [key]: orderOption === 'desc' ? 'DESC' : 'ASC' };
  } else {
    order = { createdAt: 'DESC' } as any;
  }
  const [carts, total] = await cartRepository.findAndCount({
    where: filter,
    order,
    take: options.limit,
    skip: (options.page - 1) * options.limit,
    relations: ['items.product'],
  });
  return {
    results: carts,
    page: options.page,
    limit: options.limit,
    totalPages: Math.ceil(total / options.limit),
    totalResults: total,
  };
};

/**
 * Create a Cart
 * @param {Object} cartBody
 * @returns {Promise<Cart>}
 */
const createCart = async (cartBody: ICartCreate): Promise<any> => {
  const cartRepository = AppDataSource.getRepository(Cart);
  const cartItemRepository = AppDataSource.getRepository(CartItem);
  const productRepository = AppDataSource.getRepository(Product);

  // Fetch the product with variations
  const product = await productRepository.findOne({
    where: { id: cartBody.product },
  });
  if (!product) throw new Error('Product not found');

  // Find or create a cart for the user
  let cart = await cartRepository.findOne({
    where: { user: cartBody.user },
    relations: ['items', 'items.product'],
  });

  if (!cart) {
    cart = new Cart();
    cart.user = cartBody.user;
    cart.items = [];
    cart.totalPrice = 0;
  }

  // Calculate base price (use salePrice if available, otherwise regular price)
  const basePrice = +product.salePrice || +product.price || 0;
  let variationPriceAdjustment = 0;
  let selectedVariationOption = null;

  console.log(variationPriceAdjustment, 'cartBody.variation');
  // If variation data is provided, find the matching variation option
  if (cartBody.variation && product.variation) {
    const variationData = cartBody.variation as { [key: string]: string };

    // Loop through product variations to find matching attribute
    for (const productVariation of product.variation) {
      const attribute = productVariation.attribute;
      console.log(attribute, variationData[attribute], 'cartBody.variation');

      // Check if this variation attribute matches the one in cartBody
      if (variationData[attribute]) {
        const selectedValue = variationData[attribute];
        console.log(selectedValue, 'cartBody.variation');

        // Find the matching option
        const matchingOption = productVariation.options.find((option: any) => option.value === selectedValue);
        console.log(matchingOption, 'cartBody.variation');

        if (matchingOption) {
          selectedVariationOption = matchingOption;
          // Use salePriceAdjustment if available, otherwise priceAdjustment
          variationPriceAdjustment += parseFloat(
            matchingOption.salePriceAdjustment?.toString() || matchingOption.priceAdjustment?.toString() || '0',
          );
        }
      }
    }
  }

  // Calculate total price for this item
  const itemPrice = basePrice + variationPriceAdjustment;

  let cartItemIndex = cart.items.findIndex((item) => {
    // Match by product ID
    const sameProduct = item.product.id === product.id;

    // Match by variation data (compare stringified objects)
    const itemVariationStr = item.variation ? JSON.stringify(item.variation) : '';
    const bodyVariationStr = cartBody.variation ? JSON.stringify(cartBody.variation) : '';
    const sameVariation = itemVariationStr === bodyVariationStr;

    return sameProduct && sameVariation;
  });

  if (cartItemIndex !== -1) {
    // If quantity is 0, remove the item
    if (cartBody.quantity === 0) {
      await cartItemRepository.delete(cart.items[cartItemIndex].id);
      cart.items.splice(cartItemIndex, 1);
    } else {
      // Update quantity and total
      cart.items[cartItemIndex].quantity = cartBody.quantity;
      cart.items[cartItemIndex].price = itemPrice; // Update price in case variation changed
      cart.items[cartItemIndex].total = cartBody.quantity * itemPrice;
      cart.items[cartItemIndex].variationAmount = variationPriceAdjustment;
      cart.items[cartItemIndex].variation = cartBody.variation;
    }
  } else if (cartBody.quantity > 0) {
    // Create a new cart item only if quantity > 0
    const cartItem = new CartItem();
    cartItem.cart = cart.id;
    cartItem.product = product;
    cartItem.quantity = cartBody.quantity;
    cartItem.price = itemPrice;
    cartItem.basePrice = basePrice;
    cartItem.variationAmount = variationPriceAdjustment;
    cartItem.variation = cartBody.variation;
    cartItem.total = cartItem.quantity * itemPrice;

    cart.items.push(cartItem);
  }

  // Recalculate the total price of the cart
  cart.totalPrice = cart.items.reduce((sum, item) => sum + (+item.total || 0), 0);

  // Save the cart and items
  const savedCart = await cartRepository.save(cart);
  return await cartRepository.findOne({
    where: { id: savedCart.id },
    relations: ['items', 'items.product'],
  });
};

/**
 * Get Cart by id
 * @param {ObjectId} id
 * @returns {Promise<Cart>}
 */
const getCartById = async (id: number): Promise<Cart> => {
  const cartRepository = AppDataSource.getRepository(Cart);
  const cart = await cartRepository.findOne({
    where: { id },
    relations: ['items'],
  });
  return cart;
};

/**
 * Update Cart by id
 * @param {ObjectId} CartId
 * @param {Object} updateBody
 * @returns {Promise<Cart>}
 */
const updateCartById = async (cartId: number, updateBody: ICartUpdate): Promise<any> => {
  const cartRepository = AppDataSource.getRepository(Cart);
  const cart = await cartRepository.findOne({
    where: { id: cartId },
    relations: ['items'],
  });
  if (!cart) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Cart not found!');
  }
  Object.assign(cart, updateBody);
  const savedcart = await cartRepository.save(cart);
  return savedcart;
};

/**
 * Delete cart by id
 * @param {ObjectId} cartId
 * @returns {Promise<ANM>}
 */
const deleteCartById = async (cartId: number) => {
  const cartItemRepository = AppDataSource.getRepository(CartItem);
  const cart = await cartItemRepository.findOne({
    where: { id: cartId },
  });
  if (!cart) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Cart Item not found');
  }
  await cartItemRepository.remove(cart);
  return cart;
};

export default {
  getCarts,
  createCart,
  getCartById,
  updateCartById,
  deleteCartById,
};
