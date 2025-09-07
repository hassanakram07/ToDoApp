const express = require("express");
const taskModel = require("../models/task-model");


module.exports.createTask = async function (req, res) {
  try {
    let { title, description } = req.body;

    let task = await taskModel.create({
      user: req.user.id,
      title,
      description,
    });

    res.status(201).json(task);
  } catch (err) {
    console.error(err.message);
  }
};

module.exports.getTask = async function (req, res) {
  try {
    let task = await taskModel.find({ user: req.user.id });
    res.json(task);
  } catch (err) {
    console.error(err.message);
  }
};

module.exports.updateTask = async function (req, res) {
  try {
    let task = await taskModel.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      req.body,
      { new: true }
    );
    if (!task) return res.status(400).json({ message: "Task Not Found" });
  } catch (err) {
    console.error(err.message);
  }
};

module.exports.deleteTask = async function (req, res) {
  try {
    let task = await taskModel.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });
    if (!task) return res.status(400).json({ message: "Task Not Found" });
    res.json({message: "Task Removed"})
  } catch (err) {
    console.error(err.message);
  }
};
