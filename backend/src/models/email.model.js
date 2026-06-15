const mongoose=require('mongoose');

const emailSchema=new mongoose.Schema({
    body:{
        type:String,
        required:true
    },
    subject:{
        type:String
    },
    name:{
        type:String
    }
})

const emailModel=new mongoose.model("email",emailSchema);

module.exports=emailModel;