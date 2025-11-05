const User = require('../models/userModel')
const bcrypt = require('bcrypt')

const displayEditor = async (req, res) => {
   const user = await User.findOne({_id: req.user.id})
   res.render('editProfile', {user})
}

const editDatas = async (req, res) => {
   const userId = req.params.id
   const { fullname, password } = req.body
   const avatar = req.file
   const user = await User.findOne({_id: userId})

   const passMatch = await bcrypt.compare(password, user.password)

   if(!passMatch) {
      req.session.message = {message: 'Password Incorrect!', type: 'normal'}
      return res.redirect('/edit')
   }

   if(avatar){
      const avatarUpdated = await User.findByIdAndUpdate(userId, {profilePic: `/uploads/${avatar.filename}`})
      if(!avatarUpdated) {
         req.session.message = {message:'Avatar not updated!', type: 'success'}
      }
      req.session.message = {message:'Avatar Updated!', type: 'success'}
   }

   const dataUpadated = await User.findByIdAndUpdate(userId, {fullName: fullname})
   if(!dataUpadated) {
      req.session.message = {message: 'Data not updated!', type: 'danger'}
      return res.redirect('/edit')
   }
   req.session.message = {message: 'Data updated!', type: 'success'}
   res.redirect('/account/me')
}

const displayChangePass = (req, res) => {
   const user = req.user
   res.render('changePass', {user})
}

const changePass = async (req, res) => {
   const { oldpass, newpass, confpass } = req.body
   if(newpass != confpass) {
      req.session.message = {message: 'New Password and Confirm Password are not same!', type: 'normal'}
      return res.redirect('/edit/changepass')
   }
   const userId = req.params.id
   const user = await User.findOne({_id: userId})
   if(!user) {
      req.session.message = {message:'User not found!', type: 'danger'}
      return res.redirect('/edit/changepass')
   }
   
   const passMatch = await bcrypt.compare(oldpass, user.password)
   if(!passMatch) {
      req.session.message = {message:'Old Password is incorrect', type: 'normal'}
      return res.redirect('/edit/changepass')
   }

   const hashedPass = await bcrypt.hash(newpass, 10)

   const passUpdate = await User.findByIdAndUpdate(userId, {password: hashedPass})
   if(!passUpdate) {
      req.session.message = {message:'Something went wrong while changing password!', type: 'danger'}
      return res.redirect('/edit/changepass')
   }
   req.session.message = {message:'Password Updated!', type: 'success'}
   res.redirect('/account/me')
}

module.exports = {displayEditor, editDatas, displayChangePass, changePass}