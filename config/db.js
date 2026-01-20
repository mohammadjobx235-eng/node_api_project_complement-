
const mongoose = require("mongoose");
async function connectToDB(){
      //connect to mongodb database

      try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("connected to db");
      }
      catch(error){
          console.log("connection failed to mongoDb",error);
      }

    //   mongoose
    //       .connect(process.env.MONGO_URI)
    //       .then(() => console.log('Connected to MongoDB...'))
    //       .catch(err => console.error('Could not connect to MongoDB...', err));
}
module.exports=connectToDB;
