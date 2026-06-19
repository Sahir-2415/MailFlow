const express=require('express');
const app=express();
const emailRoutes=require('./routes/email')
const cors=require('cors');
app.use(express.json());
app.use(cors());

app.use('/api/send',emailRoutes);
app.use('/api/save',emailRoutes);

module.exports=app;