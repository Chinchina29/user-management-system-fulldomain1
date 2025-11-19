const User=require("../models/User");
constbcrypt=require("bcryptjs")
// ---------------------------------

exports.signup=async(req,res)=>{
    try{
        const{name,email,password}=req.body;
        const existingUser=await User.findOne({email});
        if(existingUser) return res.status(400).send("User already exists");
        const hashedPassword=await bcrypt.hash(password,10);
        const user=new User({
            name,
            email,
            password:hashedPassword
        });
        await user.save();
        res.send("Signup successfull");
    }catch(err){
        console.error(err);
        res.status(500).send("Server error");
    }
}
// --------------------------------------
exports.login=async(req,res)=>{
    try{
        const{email,password}=req.body;
        const user=await User.findOne({email});
        if(!user) return res.status(400).send("Invalid email address or password");
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch) return res.status(400).send("Invalid email Id or password");
        req.session.user={
            id:user._id,
            name:user.name,
            email:user.email,
            role:user.role
        };
        res.send("Login Successfull !!");

    }catch(err){
        console.error(err);
        res.status(500).send("Server error")
    }
}
// ------------------------------------------------------

exports.logout=(req,res)=>{
    req.session.destroy((err)=>{
        if(err) return res.status(500).send("Error logging out");
        res.clearCookie("connect.sid");
        res.send("Logged out successfully")
    });
}