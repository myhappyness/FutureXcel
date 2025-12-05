import mongoose from "mongoose";

const connect_db = async (url) => {
    try{
        await mongoose.connect(url);
        console.log("connection sucessfull");
    }catch(e){
        console.log(e);
    }
} 

export default connect_db;