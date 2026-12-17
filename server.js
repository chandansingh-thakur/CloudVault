const expres = require('express')
const app = expres() ;
const dotenv = require('dotenv')
dotenv.config();
app.use(expres.json())

