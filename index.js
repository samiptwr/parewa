
require('dotenv').config()
const express = require('express')
const cookieParser = require('cookie-parser')
const session = require('express-session')
const mongoose = require('mongoose')
const path = require('path')

const app = express()

//middlewares
app.set('view engine', 'ejs')
app.use(express.static(path.join(__dirname, 'public')))
app.use('/uploads', express.static('./uploads'))
app.use(express.urlencoded({extended: true}))
app.use(express.json())
app.use(cookieParser())

mongoose.connect(process.env.MONGODB_URI)
   .then(() => console.log("Database connected succesfully!"))
   .catch( err => console.log(err))

app.use(session({
   secret: 'THISISSECRET',
   resave: false,
   saveUninitialized: true,
   cookie: {
      maxAge: 1000 * 60,
      secure: false
   }
}))
const sessionMessage = require('./middlewares/session')
app.use(sessionMessage)

const verifyToken = require('./middlewares/verifyJWT')

app.use('/', require('./routes/authRoutes'))
app.use('/app', verifyToken, require('./routes/appRoutes'))
app.use('/account', verifyToken, require('./routes/accountRoutes'))
app.use('/edit', verifyToken, require('./routes/editRoutes'))
app.use('/search', verifyToken, require('./routes/searchRoutes'))
app.use('/add', verifyToken, require('./routes/addDmRoutes'))
app.use('/m', verifyToken, require('./routes/appDmRoutes'))
app.use('/s', verifyToken, require('./routes/sRoutes'))
app.get('/', (req, res) => {
   res.redirect('/app')
})


app.listen(process.env.PORT || 5000, () => console.log(`Server is running at port ${process.env.PORT || 5000}`))