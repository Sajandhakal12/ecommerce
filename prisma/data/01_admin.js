module.exports = async (prisma) => {
  console.log('Seeding Admin User...');

  // 1. Ensure the 'ADMIN' role exists
  const adminRole = await prisma.roles.upsert({
    where: { name: 'admin' },
    update: {},
    create: { name: 'admin' },
  });

  // 2. Create the Admin User
  const adminUser = await prisma.users.upsert({
    where: { email: 'admin@geetaaviation.com' },
    update: {},
    create: {
      name: 'Super Admin',
      email: 'admin@geetaaviation.com',
      password: 'admin@123',
      role: 'admin',
      is_disabled: false,
      email_verified_at: new Date(),
    },
  });

  // 3. Link User to Role (Explicit many-to-many)
  await prisma.role_user.upsert({
    where: {
      user_id_role_id: {
        user_id: adminUser.id,
        role_id: adminRole.id,
      },
    },
    update: {},
    create: {
      user_id: adminUser.id,
      role_id: adminRole.id,
    },
  });

  console.log('✅ Admin user created with email: admin@geetaaviation.com');
};
