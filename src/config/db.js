const mogoose = require('mongoose');

function connectDB(){

    mogoose.connect(process.env.MONGO_URI)
    .then(() =>{
        console.log("MongoDB connected successfully")
    })
    .catch((err) => {
        console.log("Error connecting to MongoDB: ", err);
        process.exit(1)
    })
};


module.exports = connectDB;