const express = require('express');
const router = express.Router();
const authCtrl = require('../controllers/auth');
const requireAuth = require('../middlewares/requireAuth');

router.post('/register', authCtrl.register);
router.post('/login', authCtrl.login);
router.get('/protected', requireAuth, authCtrl.getProfile);

module.exports = router;