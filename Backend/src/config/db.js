const mongoose = require("mongoose")
require('dotenv').config()
const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("database connected successfully")

    }
    catch(error){
        console.log("connection failed")
        process.exit(1)
    }
}
module.exports = connectDB