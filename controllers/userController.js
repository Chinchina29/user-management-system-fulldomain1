const User=require("../models/User");
const bcrypt=require("bcryptjs");
exports.getProfile=async(req,res)=>{
    try{
        const userId=req.session.user.id;
        const user=await User.findById(userId).select("-password");
        res.send(user);

    }catch(err){
        console.error(err);
        res.status(500).send("Server error")
    }
};
// ----------------------------------------
exports.updateProfile=async(req,res)=>{
    try{
        const userId=req.session.user.id;
        const{name,email}=req.body;
        await User.findByIdAndUpdate(userId,{name,email});
        res.send("Profile updated successfully");
    }catch(err){
        console.error(err);
        res.status(500).send("Server error")
    }
};
// ----------------------------------------------------
exports.deleteAccount=async(req,res)=>{
    try{
        const userId=req.session.user.id;
        req.session.destroy(()=>{
            res.clearCookie("connect.sid");
            res.send("Account deleted successfully");
        });
    }catch(err){
        console.error(err);
        res.status(500).send("Server error")
    }
};