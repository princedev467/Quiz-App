require('dotenv').config()
const express=require('express');
const mongodbConnnect = require('./db/MongoDb');
const app=express();
const routes=require('./routes/index.routes')

app.use(express.json());

const cors = require('cors');
const cookieParser = require('cookie-parser');

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
    optionsSuccessStatus: 200   
}));
app.use(cookieParser());

// app.use('/public',express.static('public'))
mongodbConnnect();

app.use('/api/v1', routes);

app.listen(process.env.PORT, () => {
    console.log(`this port started at ${process.env.PORT}`);

})