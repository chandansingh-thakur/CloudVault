const mongoose = require('mongoose')

const UserSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        trim:true,
        lowercase:true
    },
    password:{
        type:String,
        required:true,
        unique:true,
    },
    role:{
        type:String,
        enum:['user','admin'],
        default:"user"
    },
    allotted_space:{
        type:Number,
        default:100,
        min:0
    },
    used_space: {
        type: Number,
        default: 0,
        min: 0
    }

},{timestamps:true})

module.exports = mongoose.model("User",UserSchema)