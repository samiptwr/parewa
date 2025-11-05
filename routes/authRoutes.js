const express = require('express')
const router = express.Router()

const { login, signup, logout } = require('../controllers/authControllers')

router.get('/login', (req, res) => {
   res.render('login')
})
router.post('/login', login)

router.get('/signup', (req, res) => {
   res.render('signup')
})
router.post('/signup', signup)

router.get('/logout', logout)

module.exports = router