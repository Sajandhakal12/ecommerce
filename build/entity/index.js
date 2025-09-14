"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Wishlist = exports.WholeSalePrice = exports.Vendor = exports.User = exports.Token = exports.Testimonial = exports.Review = exports.Question = exports.Product = exports.PrivacyPolicy = exports.Page = exports.OrderStatus = exports.OrderItem = exports.Order = exports.Menu = exports.Faq = exports.Coupon = exports.Config = exports.Collection = exports.City = exports.Category = exports.CartItem = exports.Cart = exports.Brand = exports.Blog = exports.Attribute = exports.Area = void 0;
const area_entity_1 = require("./area.entity");
Object.defineProperty(exports, "Area", { enumerable: true, get: function () { return area_entity_1.Area; } });
const attribute_entity_1 = require("./attribute.entity");
Object.defineProperty(exports, "Attribute", { enumerable: true, get: function () { return attribute_entity_1.Attribute; } });
const blog_entity_1 = require("./blog.entity");
Object.defineProperty(exports, "Blog", { enumerable: true, get: function () { return blog_entity_1.Blog; } });
const brand_entity_1 = require("./brand.entity");
Object.defineProperty(exports, "Brand", { enumerable: true, get: function () { return brand_entity_1.Brand; } });
const cart_entity_1 = require("./cart.entity");
Object.defineProperty(exports, "Cart", { enumerable: true, get: function () { return cart_entity_1.Cart; } });
const cartItem_entity_1 = require("./cartItem.entity");
Object.defineProperty(exports, "CartItem", { enumerable: true, get: function () { return cartItem_entity_1.CartItem; } });
const category_entity_1 = require("./category.entity");
Object.defineProperty(exports, "Category", { enumerable: true, get: function () { return category_entity_1.Category; } });
const city_entity_1 = require("./city.entity");
Object.defineProperty(exports, "City", { enumerable: true, get: function () { return city_entity_1.City; } });
const collection_entity_1 = require("./collection.entity");
Object.defineProperty(exports, "Collection", { enumerable: true, get: function () { return collection_entity_1.Collection; } });
const config_entity_1 = require("./config.entity");
Object.defineProperty(exports, "Config", { enumerable: true, get: function () { return config_entity_1.Config; } });
const coupon_entity_1 = require("./coupon.entity");
Object.defineProperty(exports, "Coupon", { enumerable: true, get: function () { return coupon_entity_1.Coupon; } });
const faq_entity_1 = require("./faq.entity");
Object.defineProperty(exports, "Faq", { enumerable: true, get: function () { return faq_entity_1.Faq; } });
const menu_entity_1 = require("./menu.entity");
Object.defineProperty(exports, "Menu", { enumerable: true, get: function () { return menu_entity_1.Menu; } });
const order_entity_1 = require("./order.entity");
Object.defineProperty(exports, "Order", { enumerable: true, get: function () { return order_entity_1.Order; } });
const orderItems_entity_1 = require("./orderItems.entity");
Object.defineProperty(exports, "OrderItem", { enumerable: true, get: function () { return orderItems_entity_1.OrderItem; } });
const orderStatus_entity_1 = require("./orderStatus.entity");
Object.defineProperty(exports, "OrderStatus", { enumerable: true, get: function () { return orderStatus_entity_1.OrderStatus; } });
const page_entity_1 = require("./page.entity");
Object.defineProperty(exports, "Page", { enumerable: true, get: function () { return page_entity_1.Page; } });
const privacyPolicy_entity_1 = require("./privacyPolicy.entity");
Object.defineProperty(exports, "PrivacyPolicy", { enumerable: true, get: function () { return privacyPolicy_entity_1.PrivacyPolicy; } });
const product_entity_1 = require("./product.entity");
Object.defineProperty(exports, "Product", { enumerable: true, get: function () { return product_entity_1.Product; } });
const question_entity_1 = require("./question.entity");
Object.defineProperty(exports, "Question", { enumerable: true, get: function () { return question_entity_1.Question; } });
const review_entity_1 = require("./review.entity");
Object.defineProperty(exports, "Review", { enumerable: true, get: function () { return review_entity_1.Review; } });
const testimonial_entity_1 = require("./testimonial.entity");
Object.defineProperty(exports, "Testimonial", { enumerable: true, get: function () { return testimonial_entity_1.Testimonial; } });
const token_entity_1 = require("./token.entity");
Object.defineProperty(exports, "Token", { enumerable: true, get: function () { return token_entity_1.Token; } });
const user_entity_1 = require("./user.entity");
Object.defineProperty(exports, "User", { enumerable: true, get: function () { return user_entity_1.User; } });
const vendors_entity_1 = require("./vendors.entity");
Object.defineProperty(exports, "Vendor", { enumerable: true, get: function () { return vendors_entity_1.Vendor; } });
const wholesalePrice_entity_1 = require("./wholesalePrice.entity");
Object.defineProperty(exports, "WholeSalePrice", { enumerable: true, get: function () { return wholesalePrice_entity_1.WholeSalePrice; } });
const wishlist_entity_1 = require("./wishlist.entity");
Object.defineProperty(exports, "Wishlist", { enumerable: true, get: function () { return wishlist_entity_1.Wishlist; } });
exports.default = {
    User: user_entity_1.User,
    Token: token_entity_1.Token,
    Category: category_entity_1.Category,
    Faq: faq_entity_1.Faq,
    Attribute: attribute_entity_1.Attribute,
    Brand: brand_entity_1.Brand,
    Vendor: vendors_entity_1.Vendor,
    Product: product_entity_1.Product,
    Menu: menu_entity_1.Menu,
    Blog: blog_entity_1.Blog,
    Testimonial: testimonial_entity_1.Testimonial,
    Question: question_entity_1.Question,
    Cart: cart_entity_1.Cart,
    CartItem: cartItem_entity_1.CartItem,
    Wishlist: wishlist_entity_1.Wishlist,
    Collection: collection_entity_1.Collection,
    PrivacyPolicy: privacyPolicy_entity_1.PrivacyPolicy,
    Order: order_entity_1.Order,
    OrderStatus: orderStatus_entity_1.OrderStatus,
    Review: review_entity_1.Review,
    Config: config_entity_1.Config,
    Page: page_entity_1.Page,
    WholeSalePrice: wholesalePrice_entity_1.WholeSalePrice,
    OrderItem: orderItems_entity_1.OrderItem,
    Coupon: coupon_entity_1.Coupon,
    Area: area_entity_1.Area,
    City: city_entity_1.City,
};
//# sourceMappingURL=index.js.map