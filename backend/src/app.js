const express=require('express');
const app=express();
const emailRoutes=require('./routes/email')
app.use(express.json());

app.use('/api/send',emailRoutes);
app.use('/api/save',emailRoutes);

module.exports=app;