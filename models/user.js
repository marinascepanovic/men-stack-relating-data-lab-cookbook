const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const foodSchema = require('./food');

const userSchema = new Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  pantry: [foodSchema], // embedded foods
});

module.exports = mongoose.model('User', userSchema);

