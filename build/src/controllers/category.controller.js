"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = require("http-status");
const pick_1 = __importDefault(require("../utils/pick"));
const ApiError_1 = __importDefault(require("../utils/ApiError"));
const catchAsync_1 = __importDefault(require("../utils/catchAsync"));
const category_service_1 = __importDefault(require("../services/category.service"));
// import redisClient from '../redis-client';
// import invalidateCache from '../utils/invalidateCache';
const getCategorys = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const filter = (0, pick_1.default)(req.query, ['name']);
    if (filter.name) {
        filter.name = { $regex: filter.name, $options: '' };
    }
    const options = (0, pick_1.default)(req.query, ['sortBy', 'limit', 'page']);
    // const cacheKey = "category_filter_" + `${JSON.stringify(filter)}` + "_options_" + `${JSON.stringify(options)}`;
    // const cachedResult = await redisClient.get(cacheKey);
    // if (cachedResult) {
    //   const result = JSON.parse(cachedResult);
    //   res.send({ data: result, message: "category lists", cache:true});
    //   return;
    // }else{
    const result = yield category_service_1.default.getCategorys(filter, options);
    // await redisClient.set(cacheKey, JSON.stringify(result), {EX: 60});
    res.send({ data: result, message: 'category lists' });
    // }
}));
const createCategory = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const category = yield category_service_1.default.createCategory(Object.assign(Object.assign({}, req.body), { createdBy: req.user.id }));
    // invalidate cache
    // await invalidateCache("category_*");
    res.status(http_status_1.status.CREATED).send({ data: category, message: 'category created' });
}));
const getCategory = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const category = yield category_service_1.default.getCategoryById(parseInt(req.params.id));
    if (!category) {
        throw new ApiError_1.default(http_status_1.status.NOT_FOUND, 'category not found!');
    }
    res.send({ data: category, message: 'category detail' });
}));
const updateCategory = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const category = yield category_service_1.default.updateCategoryById(parseInt(req.params.id), Object.assign(Object.assign({}, req.body), { updatedBy: req.user.id }));
    // invalidate cache
    // await invalidateCache("category_*");
    res.send({ data: category, message: 'category updated' });
}));
const deleteCategory = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    yield category_service_1.default.deleteCategoryById(parseInt(req.params.id));
    // invalidate cache
    // await invalidateCache("category_*");
    res.status(http_status_1.status.NO_CONTENT).send();
}));
exports.default = {
    getCategorys,
    createCategory,
    getCategory,
    updateCategory,
    deleteCategory,
};
//# sourceMappingURL=category.controller.js.map