const express = require('express')
const router = express.Router() 
const upload = require('../middlewares/multer')

const { displayEditor, editDatas, displayChangePass, changePass } = require('../controllers/editController')

router.get('/', displayEditor)
router.post('/:id', upload.single('profilepicture'), editDatas)

router.get('/changepass', displayChangePass)
router.post('/changepass/:id', changePass)

module.exports = router