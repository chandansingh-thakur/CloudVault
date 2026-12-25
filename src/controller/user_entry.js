import User from '../models/user.model.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken'

export const signup = async (req, res) => {
  try {
    const details = req.body;

    // 1. Check all required fields with logical OR (||) and return early
    if (!details.name || !details.email || !details.password) {
      return res
        .status(400)
        .send({ message: 'Please enter name, email, and password at least' });
    }

    // 2. Remove quotes so regex_email is a RegExp, not a string
    const regex_email = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!regex_email.test(details.email.trim())) {
      return res.status(400).send({ message: 'Invalid email format...' });
    }
    
    //checking whether use exists already
    const already_exists=await User.findOne({email: details.email})
    if (already_exists){
      return res.status(409).send({message:"user with given email already exists"})
    }
    const hashed_password = await bcrypt.hash(details.password, 10);

    const user = await User.create({
      name: details.name.trim(),
      password: hashed_password,
      email: details.email.trim().toLowerCase(),
    });

    // 3. Send `response` instead of `user`
    const response = user.toObject();
    response.password = details.password;

    return res.status(201).send({ message: 'User is created', user: response });
  } catch (error) {
    // Handle duplicate email (MongoDB error code 11000) or other errors
    if (error.code === 11000) {
      return res.status(409).send({ message: 'Email already exists' });
    }
    return res.status(500).send({ message: 'Server error', error: error.message });
  }
};


export const login=async (req,res)=>{
  try{
    const details = req.body
    //if email and password both did not benn provided
    if (!details.email || !details.password){
      return res.status(400).json({message:"Please provide email and password atleast.."})
    }
    //getting user from database
    const user = await User.findOne({email:details.email})
    if (!user){
      return res.status(404).json({message:`User with email ${details.email} not found`})
    }
    //matching password
    const match_password=await bcrypt.compare(details.password,user.password)
    if (!match_password){
      return res.status(400).send({message:"Please enter valid password."})
    }
    //creating token
    const token = jwt.sign({email:user.email,role:user.role,id:user._id},process.env.jwt_secret,{expiresIn:'1h'})
    res.status(200).send({message:'User successfully logged in. copy the tokens in headers for furher operations',token})
  }catch(err){
    res.status(500).send('Internal server error')
  }
}

//here logout means deleting user permanently
export const logout= async (req,res)=>{
  try{
    email=req.user.email
    const del_user=await User.findOneAndDelete({email})
    res.status(200).send({message:`User with email ${email} is been loggedout`})
  }catch(err){
    return res.status(500).send('There is an issue try again later.')
  }
}

export const update = async(req,res)=>{
  try{
    const details = req.body
    if (!details){
      return res.status(401).send('ENter something to update')
    }
    let user=await  User.findOne({email:req.user.email})
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    if (details.password){
      user.password = await bcrypt.hash(details.password.trim(), 10);
    }

    if (details.name){
      user.name = details.name.toLowerCase().trim();
    }
    
    user.save()
    res.status(200).send({message:`Your details have been updated`})
  }catch(err){
    res.status(500).send(`Internal server error`)
  }}