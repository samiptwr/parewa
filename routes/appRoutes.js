const express = require('express')
const router = express.Router()

const { displayApp } = require('../controllers/appControllers')

router.get('/', displayApp)

module.exports = router