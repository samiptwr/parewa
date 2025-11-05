const express = require('express')
const router  = express.Router()

router.get('/block/:id', (req, res) => {
   req.session.message = {message: 'This function doesnot exist! 😂😂', type: 'danger'}
   const previousUrl = req.get('Refferrer') || '/app'
   res.redirect(previousUrl)
})

router.get('/close/:id', (req, res) => {
   req.session.message = {message: 'Why do you want to close this DM? 🙂‍↔️', type: 'danger'}
   const previousUrl = req.get('Refferrer') || '/app'
   res.redirect(previousUrl)
})

router.get('/report/:id', (req, res) => {
   req.session.message = {message: 'This is just a button, which doesn\'t work 😁', type: 'danger'}
   const previousUrl = req.get('Refferrer') || '/app'
   res.redirect(previousUrl)
})

module.exports = router