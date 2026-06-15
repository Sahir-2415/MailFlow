const mongoose=require('mongoose');
const emailModel=require('../models/email.model');
const {emailSender}=require('../config/mailer');
async function emailSend(req,res){
    try{
        const emails=await emailModel.find({});
        const randomEmail=emails[Math.floor(Math.random()*emails.length)];

        await emailSender(randomEmail);
        return res.status(201).json({
            message:"Emails sent successfully",
        })
    }catch(err){
        return res.status(500).json({
            message:err.message
        })
    }
    
}

module.exports={emailSend};