// models/Person.js

const mongoose = require("mongoose");

/*
  Create a Mongoose Schema for the person prototype.
  - name: String (required)
  - age: Number
  - favoriteFoods: Array of Strings
*/

const personSchema = new mongoose.Schema({
  name: { type: String, required: true }, // required field
  age: Number,
  favoriteFoods: [String], // array of strings
});

// Export the model
module.exports = mongoose.model("Person", personSchema);
