
const User = require('../models/userModel')

const search = async (req, res) => {
   const { search } = req.body
   if(!search) {
      req.session.message = {message: 'Enter the username to search!', type: 'normal'}
      return res.redirect('/app')
   }
   const user = await User.findOne({username: search})
   if(!user) {
      req.session.message = {message: 'User not found!', type: 'danger'}
      return res.redirect('/app')
   }
   res.redirect(`/account/${user._id}`)
}

module.exports = {search}