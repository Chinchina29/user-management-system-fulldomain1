require("dotenv").config();
const connectDB=require("./config/db");
connectDB();
// -------------------------------------
const express=require("express");
const app=express();
const session=require("express-session");
require("dotenv").config();
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(session({
    secret:process.env.SESSION_SECRET||"supersecretkey",
    resave:false,
    saveUninitialized:false,
    cookie:{
        httpOnly:true,
        maxAge:1000 * 60 *60 *24
        // lifespan of cookie is 1 day

    }
}))
// ------------------------------------------
const authRoutes=require("./routes/authRoutes");
app.use("/auth",authRoutes);
// ------------------------------------
app.use((err,req,res,next)=>{
    console.error(err.stack);
    res.status(500).send("Something broke!");
});
// ----------------------------------------------
const adminRoutes=require("./routes/adminRoutes");
app.use("/admin",adminRoutes)
// ---------------------------------------------------
const userRoutes=require("./routes/userRoutes");
app.use("/user",userRoutes);
// -------------------------------------------