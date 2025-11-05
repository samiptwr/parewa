const jwt = require('jsonwebtoken')
const SECRET = process.env.SECRET

const verifyToken = (req, res, next) => {
   const token = req.cookies.token
   
   if(!token) {
      req.user = null
      return res.redirect('/login')
   }

   jwt.verify(token, SECRET, (err, user) => {
      if(err) {
         req.user = null
         return res.redirect('/login')
      }
      req.user = user
      next()
   })
}

module.exports = verifyToken