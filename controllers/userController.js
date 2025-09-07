const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userModel = require("../models/user-model");
const { generateToken } = require("../utils/generateToken");

module.exports.registerUser = async function (req, res) {
  try {
    let { name, password, email } = req.body;

    let userExist = await userModel.findOne({ email });
    if (userExist)
      return res.status(400).json({ message: "User Already Exist" });

    bcrypt.genSalt(10, function (err, salt) {
      bcrypt.hash(password, salt, async function (err, hash) {
        if (err) return res.send(err.message);
        else {
          let user = await userModel.create({
            name,
            password: hash,
            email,
          });
          res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
          });
          let token = generateToken(user);
          res.cookie("token", token);
          
          
        }
      });
    });
  } catch (err) {
    console.error(err.message);
  }
};

module.exports.loginUser = async function (req, res) {
  try {
    let { email, password } = req.body;

    let user = await userModel.findOne({ email: email });
    if (!user) return res.send("Invalid email or password");

    bcrypt.compare(password, user.password, function (err, result) {
      if (result) {
        
        let token = generateToken(user);
        res.cookie("token", token);
        res.status(200).send("user login successfully")
      } else {
        res.send("Invalid email or password");
      }
    });
  } catch (err) {
    console.error(err.message);
  }
};
