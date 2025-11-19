const express = require('express');
const {createAccount} = require('../controllers/accountController');

const router = express.Router();

router.route('/create').post(createAccount);

module.exports = router;