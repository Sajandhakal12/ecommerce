module.exports = {
  title: { type: 'String', isRequired: true },
  content: { type: 'String', isRequired: true },
  author: { type: 'String', isRequired: true },
  metaTitle: { type: 'String' },
  metaDescription: { type: 'String' },
  metaKeywords: { type: 'Array' },
  slug: { type: 'String' },
  published: { type: 'Boolean' },
};
