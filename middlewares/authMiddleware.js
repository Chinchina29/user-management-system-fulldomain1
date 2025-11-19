module.exports=(req,res,next)=>{
    if(!req.session.user){
        return res.status(401).send("Please Login first")
    }
    next();
}
// ------------------------------------
module.exports.adminOnly=(req,res,next)=>{
    if(!req.session.user||req.session.role !=="admin"){
        return res.status(403).send("Access denied");
    }
    next();
}
// -----------------------------------------
module.exports=(req,res,next)=>{
    if(!req.session.user) return res.status(401).send("Unauthorised access");
    next();
}
// --------------------------------------
module.exports.adminOnly=(req,res,next)=>{
    if(req.session.user.role!=="admin") return res.status(403).send("Forbidden");
    next();
}