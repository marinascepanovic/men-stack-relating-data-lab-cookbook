const User = require('../models/user');

// INDEX - Show pantry
const index = async (req, res) => {
  const user = await User.findById(req.params.id);
  res.render('users/index', { user });
};

// NEW - Show form to add new item
const newItem = (req, res) => {
  res.render('users/new', { userId: req.params.id });
};

// CREATE - Add new food to pantry
const create = async (req, res) => {
  const user = await User.findById(req.params.id);
  user.pantry.push(req.body);
  await user.save();
  res.redirect(`/users/${user._id}`);
};

// EDIT - Show edit form
const edit = async (req, res) => {
  const user = await User.findById(req.params.id);
  const food = user.pantry.id(req.params.foodId);
  res.render('users/edit', { user, food });
};

// UPDATE
const update = async (req, res) => {
  const user = await User.findById(req.params.id);
  const food = user.pantry.id(req.params.foodId);
  food.set(req.body);
  await user.save();
  res.redirect(`/users/${user._id}`);
};

// DELETE
const destroy = async (req, res) => {
  const user = await User.findById(req.params.id);
  user.pantry.id(req.params.foodId).deleteOne();
  await user.save();
  res.redirect(`/users/${user._id}`);
};

// COMMUNITY - View other users
const community = async (req, res) => {
  const users = await User.find();
  res.render('community', { users });
};

// VIEW OTHER USER'S PANTRY
const showOther = async (req, res) => {
  const user = await User.findById(req.params.id);
  res.render('users/show', { user });
};

module.exports = { index, newItem, create, edit, update, destroy, community, showOther };
