const router = require('express').Router();
const auth = require('../middlewares/auth.middleware');
const controller = require('../controllers/order.controller');

router.post('/', auth, controller.createOrder);
router.get('/', auth, controller.getMyOrders);
router.put('/:id/cancel', auth, controller.cancelOrder);

module.exports = router;