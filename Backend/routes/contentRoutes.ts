import express from "express";
import { authmiddleware } from "../middleware/auth";
import { ContentModel } from "../schema";
import { error } from "node:console";
import { config } from "zod/v4/core";
const Router = express.Router();

Router.post("/", authmiddleware, async (req , res)=>{
    //@ts-ignore
    const userId = req.userId;
    const {link , type , title } = req.body;
    try{
        await ContentModel.create({
            link : link,
            type : type,
            title : title,
            tags : [],
            userId : userId,
        });
        return res.json({
            message : "content post"
        }); 
    }catch(e) {
        return res.status(409).json({
            Error : e,
        });
    }
});

Router.get("/" , authmiddleware ,  async(req,res) => { 
    try{
        const UserContent = await ContentModel.find({
            //@ts-ignore
            userId : req.userId
        }).populate("userId" , "username");
        return res.json({
            message :  "content get",
            contents : UserContent
        });
    }catch(e){
        error : e
    }
        
});

Router.delete("/" , authmiddleware , async(req,res) => { 
    const contentId = req.body.contentId;
    try{
        await ContentModel.deleteOne({
            _id : contentId , 
            //@ts-ignore
            userId : req.userId
        });
        return res.status(200).json({
            message : "Content deleted successfully"
        });
    }catch(e) {
        return res.status(401).json({
            error : e
        })
    }
    
});

export default Router;

