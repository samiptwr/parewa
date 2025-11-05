const express = require('express')
const router = express.Router()

const { addDm } = require('../controllers/addDmController')

router.get('/:id', addDm)

module.exports = router