// database ko run karne ka code iske liye mongoose package chahiye

const mongoose = require("mongoose");

function connectToDB()
{
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("Datbase is connected");
        
    })
}

module.exports = connectToDB;
