
    import { status as httpStatus } from 'http-status';
    import {Order} from '../entity';
    import ApiError from '../utils/ApiError';
    import { IOrder, IOrderUpdate } from '../interfaces';
    import { AppDataSource } from '../db';
    import { ObjectLiteral } from 'typeorm';

    
    /**
     * Query for order
     * @param {Object} filter - Mongo filter
     * @param {Object} options - Query options
     * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
     * @param {number} [options.limit] - Maximum number of results per page (default = 10)
     * @param {number} [options.page] - Current page (default = 1)
     * @returns {Promise<QueryResult>}
     */
    const getOrders = async (
        filter: object,
        options: { sortBy?: string; limit?: number; page?: number },
      ): Promise<{
        results: ObjectLiteral[];
        page: number;
        limit: number;
        totalPages: number;
        totalResults: number;
      }>=> {
        const orderRepository = AppDataSource.getRepository(Order);
        const [orders, total] = await orderRepository.findAndCount({
          where: filter,
          order: options.sortBy ? { [options.sortBy]: options.sortBy.endsWith('DESC') ? 'DESC' : 'ASC' } : undefined,
          take: options.limit,
          skip: (options.page - 1) * options.limit,
        });
        return {
          results: orders,
          page: options.page,
          limit: options.limit,
          totalPages: Math.ceil(total / options.limit),
          totalResults: total,
        };
    };
    
    /**
     * Create a Order
     * @param {Object} orderBody
     * @returns {Promise<Order>}
     */
    const createOrder = async (orderBody: IOrder): Promise<IOrder> => {
        const userRepository = AppDataSource.getRepository(Order);
        const order = new Order();
        Object.assign(order, orderBody);
        await userRepository.save(order);
        return order;
    };
    
    /**
     * Get Order by id
     * @param {ObjectId} id
     * @returns {Promise<Order>}
     */
    const getOrderById = async (id:number): Promise<Order> => {
        const orderRepository = AppDataSource.getRepository(Order);
        const order = await orderRepository.findOne({
          where: { id },
        });
        return order;
    };
    
    /**
     * Update Order by id
     * @param {ObjectId} OrderId
     * @param {Object} updateBody
     * @returns {Promise<Order>}
     */
    const updateOrderById = async (orderId:number, updateBody: IOrderUpdate): Promise<IOrder> => {
        const orderRepository = AppDataSource.getRepository(Order);
        const order = await orderRepository.findOne({
          where: { id: orderId },
        });
        if (!order) {
          throw new ApiError(httpStatus.NOT_FOUND, "Order not found!");
        }
        Object.assign(order, updateBody);
        const savedorder = await orderRepository.save(order);
        return savedorder;
    };
    
    /**
     * Delete order by id
     * @param {ObjectId} orderId
     * @returns {Promise<ANM>}
     */
    const deleteOrderById = async (orderId:number) => {
        const orderRepository = AppDataSource.getRepository(Order);
        const order = await orderRepository.findOne({
          where: { id: orderId },
        });
        if (!order) {
          throw new ApiError(httpStatus.NOT_FOUND, 'Order not found');
        }
        await orderRepository.remove(order);
        return order;
    };
    
    export default {
      getOrders,
      createOrder,
      getOrderById,
      updateOrderById,
      deleteOrderById,
    };
    