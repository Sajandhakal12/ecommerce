
    import { status as httpStatus } from 'http-status';
    import {Blog} from '../entity';
    import ApiError from '../utils/ApiError';
    import { IBlog, IBlogUpdate } from '../interfaces';
    import { AppDataSource } from '../db';
    import { ObjectLiteral } from 'typeorm';

    
    /**
     * Query for blog
     * @param {Object} filter - Mongo filter
     * @param {Object} options - Query options
     * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
     * @param {number} [options.limit] - Maximum number of results per page (default = 10)
     * @param {number} [options.page] - Current page (default = 1)
     * @returns {Promise<QueryResult>}
     */
    const getBlogs = async (
        filter: object,
        options: { sortBy?: string; limit?: number; page?: number },
      ): Promise<{
        results: ObjectLiteral[];
        page: number;
        limit: number;
        totalPages: number;
        totalResults: number;
      }>=> {
        const blogRepository = AppDataSource.getRepository(Blog);
        const [blogs, total] = await blogRepository.findAndCount({
          where: filter,
          order: options.sortBy ? { [options.sortBy]: options.sortBy.endsWith('DESC') ? 'DESC' : 'ASC' } : undefined,
          take: options.limit,
          skip: (options.page - 1) * options.limit,
        });
        return {
          results: blogs,
          page: options.page,
          limit: options.limit,
          totalPages: Math.ceil(total / options.limit),
          totalResults: total,
        };
    };
    
    /**
     * Create a Blog
     * @param {Object} blogBody
     * @returns {Promise<Blog>}
     */
    const createBlog = async (blogBody: IBlog): Promise<IBlog> => {
        const userRepository = AppDataSource.getRepository(Blog);
        const blog = new Blog();
        Object.assign(blog, blogBody);
        await userRepository.save(blog);
        return blog;
    };
    
    /**
     * Get Blog by id
     * @param {ObjectId} id
     * @returns {Promise<Blog>}
     */
    const getBlogById = async (id:number): Promise<Blog> => {
        const blogRepository = AppDataSource.getRepository(Blog);
        const blog = await blogRepository.findOne({
          where: { id },
        });
        return blog;
    };
    
    /**
     * Update Blog by id
     * @param {ObjectId} BlogId
     * @param {Object} updateBody
     * @returns {Promise<Blog>}
     */
    const updateBlogById = async (blogId:number, updateBody: IBlogUpdate): Promise<IBlog> => {
        const blogRepository = AppDataSource.getRepository(Blog);
        const blog = await blogRepository.findOne({
          where: { id: blogId },
        });
        if (!blog) {
          throw new ApiError(httpStatus.NOT_FOUND, "Blog not found!");
        }
        Object.assign(blog, updateBody);
        const savedblog = await blogRepository.save(blog);
        return savedblog;
    };
    
    /**
     * Delete blog by id
     * @param {ObjectId} blogId
     * @returns {Promise<ANM>}
     */
    const deleteBlogById = async (blogId:number) => {
        const blogRepository = AppDataSource.getRepository(Blog);
        const blog = await blogRepository.findOne({
          where: { id: blogId },
        });
        if (!blog) {
          throw new ApiError(httpStatus.NOT_FOUND, 'Blog not found');
        }
        await blogRepository.remove(blog);
        return blog;
    };
    
    export default {
      getBlogs,
      createBlog,
      getBlogById,
      updateBlogById,
      deleteBlogById,
    };
    