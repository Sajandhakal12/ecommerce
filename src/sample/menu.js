module.exports = {
  title: { type: 'String', isRequired: true },
  link: { type: 'String', isRequired: true },
  parent: { type: 'Number' },
  children: { type: 'Array' },
  order: { type: 'Number' },
};
