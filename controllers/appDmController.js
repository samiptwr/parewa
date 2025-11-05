const User = require('../models/userModel')

const appDm = async (req, res) => {
   const userId = req.params.id
   const user = await User.findOne({_id: userId})
   if(!user) {
      req.session.message = { message: 'User not found!', type: 'danger'}
      return res.redirect('/app')
   }
   const thisUser = await User.findOne({_id: req.user.id}).populate('Dms')
   res.render('appDmOpen', {user, thisUser})
}

module.exports = {appDm}