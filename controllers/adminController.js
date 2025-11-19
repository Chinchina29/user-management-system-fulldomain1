const User=require("../models/User");
// const bcrypt=require("bcryptjs");
// ------------------------------------
exports.getUsers=async(req,res)=>{
    try{
        const users=await User.find();
        res.send(users);
    }catch(err){
        console.error(err);
        res.status(500).send("Server error");
    }
}
// --------------------------------------------
exports.searchUsers=async(req,res)=>{
    try{
        const q=req.query.q||"";
        const users=await User.find({
            $or:[
                {name:{$regex:/q/i}},
                {email:{$regex:/q/i}}
            ]
        });
        res.send(users);

    }catch(err){
        console.error(err);
        res.status(500).send("Server error")
    }
};
// -------------------------------------------------
const bcrypt=require("bcryptjs")
exports.createUser=async(req,res)=>{
    try{
        const{name,email,password,role}=req.body;
        const exists=await User.findOne({email});
        if(exists) return res.status(400).send("Email already exists");
        const hashedPassword=await bcrypt.hash(password,10);
        const user=new User({
            name,
            email,
            password:hashedPassword,
            role:role||"user"
        });
        await user.save();
        res.send("User created successfully");
    }catch(err){
        console.error(err);
        res.status(500).send("Server error")
    }

};
// -----------------------------------------------
exports.updateUser=async(req,res,next)=>{
    try{
        const userId=req.params.id;
        const{name,email,role}=req.body;
        await User.findByIdAndUpdate(userId,{
            name,email,role
        });
        res.send("User updated successfully");
    }catch(err){
        console.log(err);
        res.status(500).send("server error")
    }
};
// ----------------------------------------------------
exports.deleteUser=async(req,res)=>{
    try{
        const userId=req.params.id;
        await User.findByIdAndDelete(userId);
        res.send("user deleted succesfully");
    }catch(err){
        console.error(err);
        res.status(500).send("Server error")
    }
};