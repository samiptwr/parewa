
const User = require('../models/userModel')

const displayOwnAccount = async (req, res) => {
   const user = await User.findOne({_id: req.user.id})
   res.render('yourAccount', {user})
}

const displayOthersAccount = async (req, res) => {
   const userId = req.params.id
   const user = await User.findOne({_id: userId})
   if(userId == req.user.id) {
      return res.redirect('/account/me')
   }
   if(!user) {
      req.session.message = {message: 'User not found!', type: 'danger'}
      return res.redirect('/app')
   }
   const thisUser = await User.findOne({_id: req.user.id}).populate('Dms')
   let alreadyAdded = false
   if(thisUser.Dms.map(dm => dm._id.toString()).includes(userId.toString())){
      alreadyAdded = true
   }
   res.render('othersAccount', {user, alreadyAdded})
}

module.exports = {displayOwnAccount, displayOthersAccount}