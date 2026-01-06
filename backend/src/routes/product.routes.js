const router = require('express').Router();
const controller = require('../controllers/product.controller');
const auth = require('../middlewares/auth.middleware');
const role = require('../middlewares/role.middleware');
const validate = require('../middlewares/validate.middleware');
const { productValidator } = require('../validators/product.validator');

router.get('/', controller.getAll);
router.get('/:id', controller.getById);

router.post(
  '/',
  auth,
  role('ADMIN'),
  productValidator,
  validate,
  controller.create
);

router.put('/:id', auth, role('ADMIN'), controller.update);
router.delete('/:id', auth, role('ADMIN'), controller.remove);

module.exports = router;
