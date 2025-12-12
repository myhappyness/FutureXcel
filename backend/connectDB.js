import mongoose from "mongoose";

const connectDB = (url) => {
    try{
        const connect = mongoose.connect(url);
        if (!connect) return "unable to to connect to data_base";
        return "connected to data base";
    }catch(e){
        console.error(e.message, " - connect_db.js ");
    }
}

export default connectDB;