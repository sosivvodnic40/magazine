const { body } = require('express-validator');

exports.productValidator = [
  body('title').notEmpty(),
  body('price').isNumeric(),
  body('category').notEmpty()
];
