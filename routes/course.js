const { Router } = require("express");
const { userMiddleware } = require("../middlewares/user");
const { purchaseModle, courseModle } = require("../db");
const courseRouter = Router();


courseRouter.post("/purchase", userMiddleware, async function(req,res){
    const userId = req.userId;
    const courseID = req.body.courseID;
    await purchaseModle.create({
        userId,
        courseId: courseID
    })
    res.json({
        message: "you have successfully bought course"
    })

})
courseRouter.get("/preview", async function(req,res){
    const courses = await courseModle.find({});
    res.json({
        courses
    })

})


module.exports = {
    courseRouter: courseRouter
}

