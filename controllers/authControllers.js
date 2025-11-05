
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const User = require('../models/userModel')

const signup = async (req, res) => {
   const { fullname, username, email, password, confirm } = req.body

   if(password != confirm){
      req.session.message = {message: "Password and Confirm Password are not same!", type: 'danger'}
      return res.redirect('/signup')
   }

   const isEmail = await User.findOne({email: email})
   if(isEmail) {
      req.session.message = {message: "Email is already used!", type: 'normal'}
      return res.redirect('/signup')
   }

   const isUsername = await User.findOne({username: username})
   if(isUsername) {
      req.session.message = {message: "Username is already used!", type: 'normal'}
      return res.redirect('/signup')
   }

   const hashedPass = await bcrypt.hash(password, 10)

   const newUser = await User.create({fullName: fullname, username: username, email: email, password: hashedPass})
   if(!newUser){
      req.session.message = {message: "Something went wrong!", type: 'danger'}
      return res.redirect('/signup')
   }

   req.session.message = {message: "User created!!", type: 'success'}
   res.redirect('/login')
}

const login = async (req, res) => {
   const { username, email, password } = req.body

   const user = await User.findOne({username: username})
   if(!user) {
      req.session.message = {message: "No user found", type: 'danger'}
      return res.redirect('/login')
   }

   if(email != user.email) {
      req.session.message = {message: "Invalid Email", type: 'normal'}
      return res.redirect('/login')
   }

   const passMatch = await bcrypt.compare(password, user.password)
   if(!passMatch) {
      req.session.message = {message: "Invalid Password", type: 'normal'}
      return res.redirect('/login')
   }
   const token = jwt.sign({id: user._id}, process.env.SECRET, {expiresIn: '1h'})
   res.cookie('token', token)
   req.session.message = {message: `Welcome back ${user.fullName}`, type: 'normal'}
   res.redirect('/app')
}

const logout = (req, res) => {
   res.clearCookie('token')
   res.redirect('/login')
}

module.exports = {login, signup, logout}