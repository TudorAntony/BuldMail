const express = require('express');
const router = express.Router();
const { sendBulkMail } = require('../controllers/mailController');

router.post('/send', sendBulkMail);

module.exports = router;