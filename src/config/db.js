const mongoose = require('mongoose')

async function connectDB (){
    await mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
    console.log("Connected to DB")    
    }).catch((err) => {
        console.log("Database connection error", err)
        process.exit(1)
    });
}

module.exports = connectDB