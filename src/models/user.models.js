import mongoose,{Schema} from "mongoose"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import crypto from "crypto"
const userSchema= new Schema(
  {
    avatar:{
      type:{
        url:String,
        localPath:String
      },
      default:{
        url:'https://placehold.co/600x400',
        localPath:""
      }
    },
    username:{
      type:String,
      required:true,
      unique:true,
      lowercase:true,
      trim:true,
      index:true
    },
    email:{
      type:String,
      required:true,
      unique:true,
      lowercase:true,
      trim:true,      
    },
    fullName:{
      type:String,
      trim:true
    },
    password:{
      type:String,
      required:true,
    },
    isEmailVerified:{
      type:Boolean,
      default:false,
    },
    refreshToken:{
      type:String
    },
    forgotPasswordToken:{
      type:String,
    },
    forgotPasswordExpiry:{
      type:Date,
    },
    emailVerificationToken:{
      type:String
    },
    emailVerificationExpiry:{
      type:Date,
    },    

  },{timestamps:true}

)

// hashing passwords

userSchema.pre("save",async function name(next) {
  if (!this.isModified("password")) return next()
  this.password=await bcrypt.hash(this.password,10);
  next();
})

//verify if password is correct
userSchema.methods.isPasswordCorrect=async function(password){
  return await bcrypt.compare(password,this.password);
}

//generate access and refresh token and returns it

userSchema.methods.generateAccessToken=function(){
  return jwt.sign({
    _id:this.id,
    email:this.email,
    username:this.username
  },process.env.ACCESS_TOKEN_SECRET,{expiresIn:process.env.ACCESS_TOKEN_EXPIRY})
}

userSchema.methods.generateRefreshToken=function(){
  return jwt.sign({
    _id:this.id,
    email:this.email,
    username:this.username
  },process.env.REFRESH_TOKEN_SECRET,{expiresIn:process.env.REFRESH_TOKEN_EXPIRY})
}

//generates temporary token

userSchema.methods.generateTemporaryToken=function(){
  const unhashedToken= crypto.randomBytes(20).toString("hex")
  //create a hash using sha256 algo, update it with data and then
  // finalize it to any valid encoding:hex/base64/latin1
  const hashedToken=crypto.createHash("sha256").update(unhashedToken).digest("hex")
  const tokenExpiry=Date.now()+ (20*1000*60) //20 min
  return {unhashedToken,hashedToken,tokenExpiry}


}

export const User=mongoose.model("User", userSchema)