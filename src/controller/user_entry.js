import User from '../models/user.model.js';
import bcrypt from 'bcrypt';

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
