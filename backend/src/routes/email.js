const express=require('Express');
const router=express.Router();
const saveEmailController=require('../controllers/saveEmailController');
const sendEmailController = require('../controllers/sendEmailController');
router.post('/save-email',saveEmailController.saveEmail);

router.post('/send-email',sendEmailController.emailSend)


module.exports=router;