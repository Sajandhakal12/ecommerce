const allRoles = {
  admin: {},
  user: {},
};

const roles = Object.keys(allRoles);
const roleRights = allRoles;

module.exports = { roleRights, roles };
