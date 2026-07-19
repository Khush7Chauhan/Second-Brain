import express from "express"
import z from "zod"
import { UserModel } from "../schema";
import bcrypt from "bcrypt"
import JWT from "jsonwebtoken"
const router = express.Router();


const ValidUser = z.object({
      username : z.string().min(3).max(15) , 
      password : z.string().min(6).max(15)
    });


router.post("/signup" , async(req,res) => {
    const {username , password} = req.body;
        const result = ValidUser.safeParse({username : username , password : password});
    
        if(result.success){
          const foundUser = await UserModel.findOne({username : username});
          if(foundUser){
            return res.status(409).json({
              message : "User ALready exists"
            })
          }else{
    
            const hashedPassword = await bcrypt.hash(password , 10);
            await UserModel.create({
              username : username , 
              password : hashedPassword 
            });
            return res.json({
              message : "Signed Up Successfully!"
            })
          }
        }else{ 
            return res.status(400).json({
              error : result.error.format()
            })
        }
});

router.post("/login" , async(req,res) => {
    try {
    
        const {username , password} = req.body;
        const result = ValidUser.safeParse({username : username , password : password});
        if(result.success)
        {
            const foundUser = await UserModel.findOne({username : username});
            if(foundUser){
                
                const correct = await bcrypt.compare(password  , foundUser.password);
                if(correct == true) {
                  const jwtSecret = process.env.JWT_SECRET;
                  if (!jwtSecret) {
                    return res.status(500).json({
                      message: "JWT secret is not configured"
                    });
                  }
                  const token = JWT.sign({ _id: foundUser._id }, jwtSecret);
                  return res.status(200).json({
                    token : token
                  })
                }else {
                  return res.status(401).json({
                    message : "Incorrect username or password!"
                  });
                }
                
            }else {
              
              return res.status(401).json({
                message : "Incorrect username or password!"
              });
            }
    
        }
        else
        {
          return res.status(400).json({
              error : result.error.format()
          })
        }
      }catch(e){
        return res.status(501).json({
          error : e
        })
      }
});

export default router;