const express = require('express');
const {createAccount, deleteAccount} = require('../controllers/accountController');

const router = express.Router();

router.route('/').post(createAccount);
router.route('/').delete(deleteAccount);

module.exports = router;