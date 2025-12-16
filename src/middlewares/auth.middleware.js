//this generates a middleware that checks if request has access token
// and if there is, adds it to the request instead of letting the
//controller work everytime

import { User } from "../models/user.models.js";
import { ApiError } from "../utils/api-error.js";
import { asyncHandler } from "../utils/async-handler.js";
import jwt from "jsonwebtoken";

export const verifyJWT= asyncHandler(async(req,res,next)=>{
  const token=req.cookies?.accessToken|| req.header("Authorization")?.replace("Bearer ","")
  if (!token){
    throw new ApiError(401,"Unauthorized request")
  }

  try{
    const decodedToken=jwt.verify(token,process.env.ACCESS_TOKEN_SECRET)
    const user=await User.findById(decodedToken?._id).select(
      "-password -refreshToken -emailVerificationToken -emailVerificationExpiry"
    )
    if (!user) throw new ApiError(401,"Invalid access token")
    req.user=user
    next()
  
  }
  catch(err){
    throw new ApiError(401,"Invalid access token")
    
  }

})