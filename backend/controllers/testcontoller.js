import { response } from "express";
import testModel from "../schema/testSchema.js";

const insertData = async (req, res) => {
    try{
        const query = await testModel.create({data:req.body.data});
        console.log("record saved sucessfully");
        res.status(200).json({data: query});
    }catch(e){
        console.error(e);
        response.status(400).json({msg: "Attempt unsucssfull"});
    }
}

const getData = async (req, res) => {
    try{
        const data = await testModel.find();
        res.status(200).json({data: data});
        console.log("data returned");
    }catch(e){
        console.log(e);
        res.status(400).json({msg: "bad request"});
    }
}

export {insertData, getData}