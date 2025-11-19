const express=require("express");
const router=express.Router();
const adminController=require("../controllers/adminController");
const auth=require("../middlewares/authMiddleware");

// ---------------------------------------------
router.get("/users",auth,auth.adminOnly,adminController.getUsers);
router.get("/users/search",auth,auth.adminOnly,adminController.searchUsers);
router.post("/users",auth,auth.adminOnly,adminController.createUser);
router.put("/users/:id",auth,auth.adminOnly,adminController.updateUser);
router.delete("/users/:id",auth,auth.adminOnly,adminController.deleteUser);
module.exports=router;