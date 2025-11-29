import { Request } from 'express';

const allRoles: any = {
  admin: {
    static: [
      'getUsers',
      'manageUsers',

      'getAll:category',
      'create:category',
      'get:category',
      'update:category',
      'delete:category',

      'getAll:faq',
      'create:faq',
      'get:faq',
      'update:faq',
      'delete:faq',

      'getAll:attribute',
      'create:attribute',
      'get:attribute',
      'update:attribute',
      'delete:attribute',

      'getAll:brand',
      'create:brand',
      'get:brand',
      'update:brand',
      'delete:brand',

      'getAll:product',
      'create:product',
      'get:product',
      'update:product',
      'delete:product',

      'getAll:vendor',
      'create:vendor',
      'get:vendor',
      'update:vendor',
      'delete:vendor',

      'getAll:menu',
      'create:menu',
      'get:menu',
      'update:menu',
      'delete:menu',

      'getAll:blog',
      'create:blog',
      'get:blog',
      'update:blog',
      'delete:blog',

      'getAll:testimonial',
      'create:testimonial',
      'get:testimonial',
      'update:testimonial',
      'delete:testimonial',

      'getAll:question',
      'create:question',
      'get:question',
      'update:question',
      'delete:question',

      'getAll:cart',
      'create:cart',
      'get:cart',
      'update:cart',
      'delete:cart',

      'getAll:wishList',
      'create:wishList',
      'get:wishList',
      'update:wishList',
      'delete:wishList',

      'getAll:collection',
      'create:collection',
      'get:collection',
      'update:collection',
      'delete:collection',

      'getAll:order',
      'create:order',
      'get:order',
      'update:order',
      'delete:order',

      'getAll:review',
      'create:review',
      'get:review',
      'update:review',
      'delete:review',

      'getAll:privacyPolicy',
      'create:privacyPolicy',
      'get:privacyPolicy',
      'update:privacyPolicy',
      'delete:privacyPolicy',

      'create:config',

      'getAll:page',
      'create:page',
      'get:page',
      'update:page',
      'delete:page',

      'getAll:coupon',
      'create:coupon',
      'get:coupon',
      'update:coupon',
      'delete:coupon',

      'get:dashboard',

      'get:area',
      'create:area',
      'update:area',
      'delete:area',
      'get:city',
      'create:city',
      'update:city',
      'delete:city',
    ],
    dynamic: {},
  },
  adminUser: {
    static: [
      'getUsers',
      // 'manageUsers',

      'getAll:category',
      'create:category',
      'get:category',
      'update:category',
      'delete:category',

      'getAll:faq',
      'create:faq',
      'get:faq',
      'update:faq',
      'delete:faq',

      'getAll:attribute',
      'create:attribute',
      'get:attribute',
      'update:attribute',
      'delete:attribute',

      'getAll:brand',
      'create:brand',
      'get:brand',
      'update:brand',
      'delete:brand',

      'getAll:product',
      // 'create:product',
      'get:product',
      // 'update:product',
      // 'delete:product',

      'getAll:vendor',
      'create:vendor',
      'get:vendor',
      'update:vendor',
      'delete:vendor',

      'getAll:menu',
      'create:menu',
      'get:menu',
      'update:menu',
      'delete:menu',

      'getAll:blog',
      'create:blog',
      'get:blog',
      'update:blog',
      'delete:blog',

      'getAll:testimonial',
      'create:testimonial',
      'get:testimonial',
      'update:testimonial',
      'delete:testimonial',

      'getAll:question',
      'create:question',
      'get:question',
      'update:question',
      'delete:question',

      'getAll:cart',
      'create:cart',
      'get:cart',
      'update:cart',
      'delete:cart',

      'getAll:wishList',
      'create:wishList',
      'get:wishList',
      'update:wishList',
      'delete:wishList',

      'getAll:collection',
      'create:collection',
      'get:collection',
      'update:collection',
      'delete:collection',

      'getAll:order',
      'create:order',
      'get:order',
      'update:order',
      'delete:order',

      'getAll:review',
      'create:review',
      'get:review',
      'update:review',
      'delete:review',

      'getAll:privacyPolicy',
      'create:privacyPolicy',
      'get:privacyPolicy',
      'update:privacyPolicy',
      'delete:privacyPolicy',

      // 'create:config',

      'getAll:page',
      'create:page',
      'get:page',
      'update:page',
      'delete:page',

      'getAll:coupon',
      'create:coupon',
      'get:coupon',
      'update:coupon',
      'delete:coupon',

      'get:dashboard',

      'get:area',
      'create:area',
      'update:area',
      'delete:area',
      'get:city',
      'create:city',
      'update:city',
      'delete:city',
    ],
    dynamic: {
      'create:product': (req: Request) => {
        req.body.isPublished = false;
      },
      'update:product': (req: Request) => {
        delete req.body.isPublished;
      },
    },
  },
  user: {
    static: ['getUsers', 'getAll:coupon', 'get:coupon'],
    dynamic: {
      'create:review': (req: Request) => {
        req.body.user = req.user.id;
        return true;
      },
      'update:review': (req: Request) => {
        req.query.user = req.user.id as any;
        req.body.user = req.user.id as any;
        return true;
      },
      'delete:review': (req: Request) => {
        req.query.user = req.user.id as any;
        return true;
      },
      'create:order': (req: Request) => {
        req.body.customer = req.user.id;
        return true;
      },
      'update:order': (req: Request) => {
        req.query.customer = req.user.id as any;
        req.body.customer = req.user.id as any;
        return true;
      },
      'create:wishList': (req: Request) => {
        req.body.user = req.user.id;
        return true;
      },
      'create:cart': (req: Request) => {
        req.body.user = req.user.id;
        return true;
      },
      'create:question': (req: Request) => {
        req.body.customer = req.user.id;
        return true;
      },
      'update:question': (req: Request) => {
        req.query.customer = req.user.id as any;
        req.body.customer = req.user.id as any;
        return true;
      },
      'getAll:cart': (req: Request) => {
        req.query.user = req.user.id as any;
        return true;
      },
      'getAll:wishList': (req: Request) => {
        req.query.user = req.user.id as any;
        return true;
      },
      'delete:wishList': (req: Request) => {
        req.query.user = req.user.id as any;
        return true;
      },
      'getAll:order': (req: Request) => {
        req.query.customer = req.user.id as any;
        return true;
      },
    },
  },
};

const roles = Object.keys(allRoles);
const roleRights = allRoles;

export { roleRights, roles };
