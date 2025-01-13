module.exports = {
  image: { isRequired: true, type: 'String' },
  name: { type: 'String', isRequired: true },
  slug: { type: 'String', isRequired: true },
  details: { type: 'String', isRequired: true },
  iconName: { type: 'String', isRequired: true },
  type: { type: 'String', isRequired: true },
  parentCategory: { type: 'Number' },
};
