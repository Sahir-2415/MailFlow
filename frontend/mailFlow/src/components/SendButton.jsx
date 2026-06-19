import React from 'react'
import { useState } from 'react'
import sendEmail from '../api/emailApi'
import './SendStatus.css'
function sendButton() {
    const [loading,setLoading]=useState(false); // disables button + shows Sending...
    const [status,setStatus]=useState(''); // shows success or failure message after response

    const handleSend=async()=>{
        setLoading(true);
        setStatus("");
    try{
        const res=await sendEmail(); // sendEmail calls backend i.e. /send-email api or endpoint
        setStatus("Sent! 💌");
        // console.log(res.data); 
    }catch(err){
        setStatus("Failed to send 😢");
        console.log(err);
    }finally{
        setLoading(false);
    }
    }
  return (
    <div className='sendContainer'>
      <button className='sendBtn' onClick={handleSend} disabled={loading}>
        {loading?"Sending...":"Send Email 💌"}
      </button>
      {status && <p className='sendStatus'>{status}</p>}
    </div>
  )
}

export default sendButton
