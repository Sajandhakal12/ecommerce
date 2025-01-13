"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Category = exports.Token = exports.User = void 0;
const user_entity_1 = require("./user.entity");
Object.defineProperty(exports, "User", { enumerable: true, get: function () { return user_entity_1.User; } });
const token_entity_1 = require("./token.entity");
Object.defineProperty(exports, "Token", { enumerable: true, get: function () { return token_entity_1.Token; } });
const category_entity_1 = require("./category.entity");
Object.defineProperty(exports, "Category", { enumerable: true, get: function () { return category_entity_1.Category; } });
exports.default = {
    User: user_entity_1.User,
    Token: token_entity_1.Token,
    Category: category_entity_1.Category,
};
//# sourceMappingURL=index.js.map