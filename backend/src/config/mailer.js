const nodemailer=require('nodemailer');

async function emailSender(email){
    const transporter=nodemailer.createTransport({
        service:"gmail",
        auth:{
            user:process.env.GMAIL_ACC,
            pass:process.env.GMAIL_APP_PASSWORD
        },
        // For local development only
        tls:{
            rejectUnauthorized:false
        }
        //if we dont do this , we get a ssl issue 
    })

    const mailOptions={
        from:process.env.GMAIL_ACC,
        to:process.env.HER_EMAIL,
        subject:email.subject,
        text:email.body
    }

    // transporter.sendMail(mailOptions,(error,info)=>{
    //     if(error){
    //         console.log('Error occured:',error);
    //     }else{
    //         console.log('Email sent successfully',info.response);
    //     }
    // })

    
    const info=await transporter.sendMail(mailOptions);

    console.log("email sent successfully",info.response);
    return info

}

module.exports={emailSender}