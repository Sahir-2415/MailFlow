const emailModel=require('../models/email.model');

async function saveEmail(req,res){
    try{
        const {subject, body}=req.body;

    const email=await emailModel.create({
        body,
        subject
    })

    return res.status(201).json({
        message:"Email created successfully"
    })
    }catch(err){
        return res.status(500).json({
            message:err.message
        })
    }
    
}


module.exports={saveEmail};



























// const nodeMailer=require('nodemailer');


// const transporter=nodeMailer.createTransport({
//     service:"gmail",
//     auth:{
//         user:process.env.GMAIL_ACC,
//         pass:process.env.GMAIL_APP_PASSWORD
//     }
// });

// transporter.verify((err,success)=>{
//     if(err){
//         console.log(err);
//     }else{
//         console.log("SMTP connection successfull");
//     }
// })

// async function sendEmail(to,sub,msg){
//     try{
//        await transporter.sendMail({
//         // to:process.env.HER_EMAIL,
//         // sub:"Love Message",
//         // msg:"I Love You Soo Muchhh Beautiful"  
//         to:to,
//         subject:sub,
//         html:msg
//     })
//     console.log(process.env.GMAIL_ACC);
//     }catch(err){
//         console.log(err);
//     }
// }

// sendEmail(process.env.HER_EMAIL,"Yo it's me","Did you get this email??");