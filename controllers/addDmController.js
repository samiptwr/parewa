const User = require('../models/userModel')
const DM = require('../models/dmModel')

const addDm = async (req, res) => {
   const userId = req.params.id
   const thatUser = await User.findOne({_id: userId})
   if(!thatUser) {
      req.session.message = {message: 'User not found!', type: 'danger'}
      return res.redirect('/app')
   }
   if(userId == req.user.id) {
      req.session.message = {message: 'You cannot add yourself!', type: 'danger'}
      return res.redirect('/app')
   }
   const dmCreated = await DM.create({users: [userId, req.user.id]})
   const dmAdded = await User.findByIdAndUpdate(req.user.id, {$push: { Dms: userId}}, {new: true})
   if(!dmAdded) {
      req.session.message = {message: 'DM cannot be added!' , type: 'danger'}
      return res.redirect('/app')
   }
   await User.findByIdAndUpdate(userId, {$push: {Dms: req.user.id}})
   req.session.message = {message: 'New DM added!' , type: 'success'}
   res.redirect('/app')
}

module.exports = {addDm}