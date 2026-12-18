// iska kaam hai server ko run karna

require('dotenv').config();

const app = require('./src/app');


app.listen(3000,()=>{
    console.log("server is running at port no 3000");  
})

// database co connect karna

const connectToDB = require('./src/config/database')
connectToDB()