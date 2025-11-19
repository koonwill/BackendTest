const express = require('express');

const router = express.Router();

router.use('/users', require('./userRoutes'));
router.use('/accounts', require('./accountRoutes'));
router.use('/transactions', require('./transactionRoutes'));
router.use('/categories', require('./categoryRoutes'));

module.exports = router;