const mongoose = require('mongoose')

const messageSchema = mongoose.Schema({
   sender: {
      type: mongoose.Types.ObjectId,
      ref: 'User',
      required: true
   },
   content: {
      type: String,
      required: true
   },
   dm: {
      type: mongoose.Types.ObjectId,
      ref: 'DM',
      required: true
   }
}, {timestamps: true})

module.exports = mongoose.model('Message', messageSchema)

