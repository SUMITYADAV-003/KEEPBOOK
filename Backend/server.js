
require('dotenv').config()
const app = require("./src/app.js");
const ConnectToDb = require("./src/config/db.connect.js");











ConnectToDb();


app.listen(process.env.PORT, (req,res) => {
  console.log(`Server is running on ${process.env.PORT}`);
})