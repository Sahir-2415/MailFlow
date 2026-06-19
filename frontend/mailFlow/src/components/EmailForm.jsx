import React from 'react'
import { useState } from 'react'
import './emailForm.css'
function EmailForm() {
    const [sub,setSubject]=useState("");
    const [message,setMessage]=useState("");

    async function saveOnDB(){
        try{
            const response=await fetch(
            "http://localhost:3000/api/save/save-email",
            {
                method:'POST',
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({
                    subject:sub,
                    body:message
                })
            }
        )
        const data=await response.json(); // for debugging why are we getting 500 error and if data is actually being fetched from database
        console.log(data);
        }catch(err){
            console.log(err);
        }
        
    }

  return (
    <div className='container'>
        <h2>Mail Anywhere Today !!</h2>
         <div className="subjectContainer">
            <h3>SUBJECT:</h3>
            <input type="text" onChange={(e)=>setSubject(e.target.value)} placeholder='Enter the subject'/>
        </div>
        
        <div className="bodyContainer">
                <h3>Message: </h3>
                <input type="text" onChange={(e)=>setMessage(e.target.value)} placeholder='Write something here'/>
        </div>
        <div>
            <button className='saveBtn' onClick={saveOnDB}>Save Email</button>
        </div>
    </div>
  )
}

export default EmailForm
