// server.js

// ================================================
// 1) Load dependencies and connect to MongoDB
// ================================================
const mongoose = require("mongoose");
require("dotenv").config();

// Load the Person model
const Person = require("./models/Person");

// Connect to MongoDB using the URI stored in .env
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// ================================================
// 2) Create and Save a Single Person
// ================================================
const createPerson = () => {
  // Create instance using Person constructor
  const person = new Person({
    name: "John",
    age: 30,
    favoriteFoods: ["pizza", "pasta"],
  });

  // Save to database
  person.save((err, data) => {
    if (err) return console.log(err);
    console.log("Saved person:", data);
  });
};

// ================================================
// 3) Create Many People using Model.create()
// ================================================
const arrayOfPeople = [
  { name: "Mary", age: 25, favoriteFoods: ["burritos"] },
  { name: "Adam", age: 20, favoriteFoods: ["hamburger"] },
  { name: "Jane", age: 28, favoriteFoods: ["salad"] },
];

const createManyPeople = () => {
  Person.create(arrayOfPeople, (err, data) => {
    if (err) return console.log(err);
    console.log("Many people created:", data);
  });
};

// ================================================
// 4) Find people by name using Model.find()
// ================================================
const findPeopleByName = (personName) => {
  Person.find({ name: personName }, (err, data) => {
    if (err) return console.log(err);
    console.log("People found:", data);
  });
};

// ================================================
// 5) Find one person by favoriteFood using findOne()
// ================================================
const findOneByFood = (food) => {
  Person.findOne({ favoriteFoods: food }, (err, data) => {
    if (err) return console.log(err);
    console.log("Found person by food:", data);
  });
};

// ================================================
// 6) Find person by ID using findById()
// ================================================
const findPersonById = (personId) => {
  Person.findById(personId, (err, data) => {
    if (err) return console.log(err);
    console.log("Person found by ID:", data);
  });
};

// ================================================
// 7) Classic Update: Find → Edit → Save
// ================================================
const findEditSave = (personId) => {
  Person.findById(personId, (err, person) => {
    if (err) return console.log(err);

    // Add hamburger
    person.favoriteFoods.push("hamburger");

    // Save updated document
    person.save((err, updatedPerson) => {
      if (err) return console.log(err);
      console.log("Updated person:", updatedPerson);
    });
  });
};

// ================================================
// 8) Update using findOneAndUpdate()
// ================================================
const findAndUpdate = (personName) => {
  Person.findOneAndUpdate(
    { name: personName },
    { age: 20 }, // update age
    { new: true }, // return updated document
    (err, data) => {
      if (err) return console.log(err);
      console.log("Updated person with findOneAndUpdate:", data);
    }
  );
};

// ================================================
// 9) Delete a document by ID
// ================================================
const deleteById = (personId) => {
  Person.findByIdAndRemove(personId, (err, data) => {
    if (err) return console.log(err);
    console.log("Person deleted:", data);
  });
};

// ================================================
// 10) Delete Many (remove all 'Mary')
// ================================================
const deleteManyMary = () => {
  Person.remove({ name: "Mary" }, (err, result) => {
    if (err) return console.log(err);
    console.log("Deleted Mary records:", result);
  });
};

// ================================================
// 11) Chain Query Helpers
// Sort → Limit → Select → Exec
// ================================================
const chainSearch = () => {
  Person.find({ favoriteFoods: "burritos" })
    .sort("name") // sort alphabetically
    .limit(2) // limit to 2 docs
    .select("-age") // hide age field
    .exec((err, data) => {
      if (err) return console.log(err);
      console.log("Chain query result:", data);
    });
};

// ================================================
// Call functions here for testing one by one
// ================================================

// createPerson();
// createManyPeople();
// findPeopleByName("John");
// findOneByFood("burritos");
// findPersonById("ID_HERE");
// findEditSave("ID_HERE");
// findAndUpdate("Jane");
// deleteById("ID_HERE");
// deleteManyMary();
// chainSearch();
