const router = require('express').Router();
const auth = require('../middlewares/auth.middleware');
const controller = require('../controllers/profile.controller');

router.get('/', auth, controller.getProfile);
router.put('/', auth, controller.updateProfile);

module.exports = router;
