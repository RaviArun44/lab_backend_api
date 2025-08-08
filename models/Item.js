const { request } = require('express');
const mongoose=require('mongoose');
const ItemSchwma=new mongoose.Schema({
    name:{try:String,required:true}
});