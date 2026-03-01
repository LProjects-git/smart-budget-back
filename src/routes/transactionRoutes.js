const express = require('express');
const router = express.Router();
const transactionCtrl = require('../controllers/transaction');
const requireAuth = require('../middlewares/requireAuth');

router.use(requireAuth);

router.post('/analyze', transactionCtrl.addExpenseFromText);
router.get('/', transactionCtrl.getUserTransactions);
router.get('/stats', transactionCtrl.getStats);
router.delete('/:id', transactionCtrl.deleteTransaction);

module.exports = router;