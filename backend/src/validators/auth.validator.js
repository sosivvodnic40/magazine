const { body } = require('express-validator');

exports.registerValidator = [
  body('email').isEmail(),
  body('password').isLength({ min: 6 })
];
