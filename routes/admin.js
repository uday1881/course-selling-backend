const { Router } = require("express");
const adminRouter = Router();
const { adminModle, courseModle } = require("../db");

const { z } = require("zod");
const bcrypt = require("bcrypt");

const jwt = require("jsonwebtoken");
const { JWT_ADMIN_PASSWORD } = require("../config");
const { adminMiddleware } = require("../middlewares/admin");

const signupSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
    firstName: z.string().min(1),
    lastName: z.string().min(1)
});

adminRouter.post("/signup", async function(req, res) {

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

        await adminModle.create({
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



adminRouter.post("/signin", async function(req, res){

    try {
        const { email, password } = req.body;

        const admin = await adminModle.findOne({
            email: email
        });

        if (!admin) {
            return res.status(403).json({
                message: "Invalid credentials"
            });
        }

        const isMatch = await bcrypt.compare(password, admin.password);

        if (!isMatch) {
            return res.status(403).json({
                message: "Invalid credentials"
            });
        }

        const token = jwt.sign(
            { id: admin._id },
            JWT_ADMIN_PASSWORD
        );

        res.json({
            token: token
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Something went wrong"
        });
    }

});



adminRouter.post("/course", adminMiddleware, async function(req,res){
    const adminId = req.userId;
    const { title, description, imageUrl, price} = req.body;

    const course = await courseModle.create({
        title: title,
        description: description,
        imageUrl: imageUrl,
        price: price,
        creatorId: adminId
    });

    res.json({
        message: "course created",
        courseID: course._id
    })
})



adminRouter.put("/course", adminMiddleware, async function(req,res){
    const adminId = req.userId;
    const { title, description, imageUrl, price, courseID} = req.body;

    const course = await courseModle.updateOne({
        _id: courseID,
        creatorId:adminId
    },{
        title: title,
        description: description,
        imageUrl: imageUrl,
        price: price,
    });

    res.json({
        message: "course updated",
        courseID: courseID
    })
})
  
adminRouter.get("/course/bulk", adminMiddleware, async function(req,res){
    const adminId = req.userId;
    const courses = await courseModle.find({
        creatorId: adminId
    });

    res.json({
        message: "course updated",
        courses
    })
})

module.exports = {
    adminRouter:adminRouter
}