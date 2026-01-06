const router = require('express').Router();
const controller = require('../controllers/auth.controller');
const validate = require('../middlewares/validate.middleware');
const { registerValidator } = require('../validators/auth.validator');

router.post('/register', registerValidator, validate, controller.register);
router.post('/login', controller.login);

module.exports = router;
