const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const cookieParser = require('cookie-parser');
const main = require('./src/config/db.js')
const authRoutes = require('./src/routes/authRoutes.js')
const productRoute = require('./src/routes/productRoutes.js');
const orderRoute = require('./src/routes/orderRoutes.js')
const app = express();


const corsOptions = {
    origin: 'https://marvelous-manatee-1092c8.netlify.app/', 
    credentials: true, 
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
};
app.use(express.json(corsOptions));
app.use(cors());
app.use(cookieParser());



app.use('/api/auth', authRoutes);
app.use('/api/products',productRoute);
app.use('/api/orders',orderRoute)


main().then(() => {
    console.log("Connected to Database");
    app.listen(process.env.PORT, () => {
        console.log(`Server started on port ${process.env.PORT}`);
    });
}).catch((err) => {
    console.log("Database connection failed:", err);
});