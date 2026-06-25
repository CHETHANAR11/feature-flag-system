import mongoose from "mongoose";

const connectDB = async()=>{
   try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDb Connected");
    }catch(error){
        console.log("MongoDb connection Failed:",error.message);
        process.exit(1);//1->failure
   }
};

export default connectDB;


