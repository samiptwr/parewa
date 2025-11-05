const express = require('express')
const router = express.Router()

const { displayOwnAccount, displayOthersAccount } = require('../controllers/accountController')

router.get('/me', displayOwnAccount)
router.get('/:id', displayOthersAccount)

module.exports = router