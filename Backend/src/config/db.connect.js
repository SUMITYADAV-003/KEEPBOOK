const mongoose = require("mongoose");

function ConnectToDb(){
  mongoose.connect(process.env.MONGO_URL)
  .then(() => {
    console.log("Database Connected Sucessfully :");
    
  })
  .catch((err) => {
    console.log("Database error", err);
  })
}


module.exports = ConnectToDb;