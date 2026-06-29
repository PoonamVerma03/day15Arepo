const User = require("../models/User")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")

// Registration
const register = async(req,res)=>{
     try{
          const {name, email, password} = req.body;
          const oldUser = await User.findOne({email});
          if(oldUser){
               return res.status(500).json({
                    success:false,
                    message:"User already exist"
               });
          }
          const hashPassword = await bcrypt.hash(password,10);
          const user = await User.create({name, email, password:hashPassword});
          res.status(201).json({
               success:true,
               message:"Unable to register",
               error:err.message
          });

     }
     catch(err){
          res.status(500).json({
               success:false,
               message:"Unable To Register",
               error: err.message
          });
     }
};

// Login
const login = async(req,res)=>{
     try{
          const {email, password} = req.body;
          const user = await User.findOne({email});
          if(!user){
               return res.status(401).json({
                    success:false,
                    message:"Invalid Email"
               });
          }
          const isMatch = await bcrypt.compare(password, user.password);
          if(!isMatch){
               return res.status(401).json({
                    success:false,
                    message:"Invalid Password"
               });
          }
          const token = jwt.sign({
               id:user._id
          }, process.env.SECRET_KEY,{expiresIn: "1d"})
          res.json({
               success:true,
               message:"Login success",
               token,
               data:user
          });
     }
     catch(err){
          res.status(401).json({
               success:false,
               message:"Unbale to login",
               error:err
          });
     }
};

// Profile
const profile = (req,res)=>{
     res.json({
          success:true,
          message: "Profile Fetched",
          user: req.user
     });
};

// Logout
const logout = ()=> {};

module.exports = {register, login, profile, logout};