module.exports = {
  name: { type: 'String', isRequired: true },
  code: { type: 'String', isRequired: true },
  type: { type: 'String', isRequired: true },
  isRequired: { type: 'Boolean', isRequired: true },
  isFilterable: { type: 'Boolean', isRequired: true },
  isPublished: { type: 'Boolean', isRequired: true },
  options: { type: 'Array', isRequired: true },
};
