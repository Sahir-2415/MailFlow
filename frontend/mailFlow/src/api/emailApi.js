import axios from 'axios'

const BASE_URL=import.meta.env.VITE_BACKEND_URL;

const sendEmail=()=>{
    axios.post(`${BASE_URL}/send/send-email`);
}

export default sendEmail;