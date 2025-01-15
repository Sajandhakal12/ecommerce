const allRoles = {
  admin: [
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
  ],
};

const roles = Object.keys(allRoles);
const roleRights = new Map(Object.entries(allRoles));

export { roles, roleRights };
