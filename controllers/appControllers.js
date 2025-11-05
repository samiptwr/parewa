
const User = require('../models/userModel')

const displayApp = async (req, res) => {
   const user = await User.findOne({_id: req.user.id}).populate('Dms')
   console.log(user)
   if(!user) {
      req.session.message = {message: 'Something went wrong', type: 'Danger'}
      return res.redirect('/login')
   }
   res.render('app', {user})
}

module.exports = {displayApp}