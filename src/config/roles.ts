const allRoles = {
  admin: [
    'getUsers',
    'manageUsers',
    'getAll:category',
    'create:category',
    'get:category',
    'update:category',
    'delete:category',
  ],
};

const roles = Object.keys(allRoles);
const roleRights = new Map(Object.entries(allRoles));

export { roles, roleRights };
