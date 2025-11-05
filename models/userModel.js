const mongoose = require('mongoose')

const userSchema = mongoose.Schema({
   fullName: {
      type: String,
      required: true
   }, 
   username: { 
      type: String,
      required: true,
      unique: true
   }, 
   email: {
      type: String,
      required: true,
      unique: true
   }, 
   password: {
      type: String,
      required: true
   },
   profilePic : {
      type: String,
      default: '/imgs/our-user.jpg'
   },
   Dms : [{
      type: mongoose.Types.ObjectId,
      ref: 'DM'
   }]
}, {timestamps: true})

module.exports = mongoose.model('User', userSchema)