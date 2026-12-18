// create a server

const express = require("express");
const app = express();

app.use(express.json());// middleware 

const noteModel = require("./models/note.model");

// now creating api's

// 1. POST /api/note req.body={title,description}

app.post('/api/notes',async(req,res)=>{

       const {title, description}= req.body;// destructure

        // create karti hai database mein aur return bhi karti hai
       const note = await noteModel.create({
            title , description
       })
       
       res.status(201).json({
            "message" : "note is created successfully",
            "data":note
       })
})


// 2. GET /api/notes fetch all the data from the database

app.get( '/api/note' , async(req,res)=>{
    const TotalNotes = await noteModel.find();// saare data ko wo le aati hai *hamesha ek array of objects ke format me data return karti hai
    res.status(200).json({
        "message":"notes fetched successfully",
        TotalNotes
    })
})

// 3. DELETE /api/notes/:id delete the note with the help of it's unique id

app.delete('/note/:id',async(req,res)=>{
    const id= req.params.id;
    // console.log("Hello world",id);
    await noteModel.findByIdAndDelete(id);
    res.status(200).json({
        message: "note deleted successfully"
    })
})

// 4. PATCH /api/notes/:id update the notes 
app.patch('/note/:id',async(req,res)=>{
    const id = req.params.id;
    const { description } = req.body;// object destructing mein name same hona chahiye destructring ke time par
    await noteModel.findByIdAndUpdate(id,{description});
    res.status(200).json({
      "message": "updated successfully"
    })
})

module.exports = app;





// pahle jab humne dataBase nahi padha tha tab hum server wale code mein hi ek variable bana rahe the aur jab server reload ho rha tha to baar baar wo variable suru se intialsie aur declare ho rha tha jisse data erase ho ja rha tha par ab hum dataBase mein saare data ko rakh rahe hai to server reload hoye ya kuch hoye data humara safely dataBAse mein store rehta hai 