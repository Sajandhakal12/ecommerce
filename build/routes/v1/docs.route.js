"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const swagger_jsdoc_1 = __importDefault(require("swagger-jsdoc"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const swaggerDef_1 = __importDefault(require("../../docs/swaggerDef"));
const router = express_1.default.Router();
const specs = (0, swagger_jsdoc_1.default)({
    swaggerDefinition: swaggerDef_1.default,
    apis: ['src/docs/*.yml', 'src/routes/v1/*.ts'],
});
router.use('/', swagger_ui_express_1.default.serve);
router.get('/', swagger_ui_express_1.default.setup(specs, {
    swaggerOptions: {
        persistAuthorization: true,
        requestInterceptor: (req) => {
            if (req.url.includes('/auth/login')) {
                req.responseInterceptor = (res) => {
                    try {
                        const token = res.body?.tokens?.access?.token;
                        if (token) {
                            const authorization = {
                                bearerAuth: {
                                    name: 'bearerAuth',
                                    schema: {
                                        type: 'http',
                                        scheme: 'bearer',
                                        bearerFormat: 'JWT',
                                    },
                                    value: token,
                                },
                            };
                            window.localStorage.setItem('authorized', JSON.stringify(authorization));
                            // @ts-ignore
                            ui.preauthorizeApiKey('bearerAuth', token);
                        }
                    }
                    catch (e) {
                        console.error('Error setting JWT token:', e);
                    }
                    return res;
                };
            }
            return req;
        },
    },
}));
exports.default = router;
//# sourceMappingURL=docs.route.js.map