const { Router } = require("express");
const userRouter = Router();

const { userModle, purchaseModle, courseModle } = require("../db");

const { z } = require("zod");
const bcrypt = require("bcrypt");

const jwt = require("jsonwebtoken");
const { JWT_USER_PASSWORD } = require("../config");
const { userMiddleware } = require("../middlewares/user");

const signupSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
    firstName: z.string().min(1),
    lastName: z.string().min(1)
});

userRouter.post("/signup", async function(req, res) {

    try {
        const parsedData = signupSchema.safeParse(req.body);

        if (!parsedData.success) {
            return res.status(400).json({
                message: "Invalid input",
                errors: parsedData.error.errors
            });
        }

        const { email, password, firstName, lastName } = parsedData.data;

        const hashedPassword = await bcrypt.hash(password, 10);

        await userModle.create({
            email: email,
            password: hashedPassword,
            firstName: firstName,
            lastName: lastName
        });

        res.json({
            message: "Signup succeeded"
        });

    } catch (error) {
        res.status(500).json({
            message: "Something went wrong"
        });
    }
});



userRouter.post("/signin", async function(req, res){

    try {
        const { email, password } = req.body;

        //Find user by email
        const user = await userModle.findOne({
            email: email
        });

        if (!user) {
            return res.status(403).json({
                message: "Invalid credentials"
            });
        }

        //Compare password (DO NOT hash again)
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(403).json({
                message: "Invalid credentials"
            });
        }

        //Generate token
        const token = jwt.sign(
            { id: user._id },
            JWT_USER_PASSWORD
        );

        res.json({
            token: token
        });

    } catch (error) {
        res.status(500).json({
            message: "Something went wrong"
        });
    }

});




userRouter.get("/purchases", userMiddleware, async function(req,res){
    const userId =  req.userId;

    const purchases = await purchaseModle.find({
        userId
    })
    const purchasedCourseIds = purchases.map(x => x.courseId);

    const coursesData = await courseModle.find({
        _id: { $in: purchasedCourseIds }
    })
    res.json({
        purchases,
        coursesData
    })
})


module.exports = {
    userRouter: userRouter
}