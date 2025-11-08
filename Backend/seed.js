const MongoConnect = require("./Utils/MongoConnect");
const exercise = require("./Models/ExerciseSchema");
const data = require("./Data/Exercise.json");
require("dotenv").config();




async function seedExercises() {
  await MongoConnect(process.env.ATLAS_URL);
  const arr = [];
  for (let i = 0; i < data.length; i++) {
    console.log(data[i].name)
    arr.push(exercise.create(data[i]));
  }
  console.log("Seeding Exercises...");
  await Promise.all(arr).then(() => {
    console.log("Seeding Done!");
  });
}

seedExercises();
