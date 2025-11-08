const express=require('express');
require('dotenv').config();
const mongoConnect=require('./Utils/MongoConnect');
const app=express();



mongoConnect(process.env.ATLAS_URL);