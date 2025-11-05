const express = require('express')
const router = express.Router()

const { appDm } = require('../controllers/appDmController')

router.get('/:id', appDm)

module.exports = router