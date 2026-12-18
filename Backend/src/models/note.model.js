// schema and notemodel

// schema means format of data which we will store at database

const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
    title : String,
    description : String
})

// model means we create many note jo ki ek jagah store hoga wahi hai model

const noteModel = mongoose.model('notes',noteSchema);
// same data ko agar hum saath me rakhte hai to use hum collection kehte hai 
// notes is the collection which is made at database which stores all the note

// noteModel ki madad se hi hum sarre CRUD opeation karte hain 
// 1. Delete 2. Read 3. Write 4. Update 

module.exports = noteModel;

