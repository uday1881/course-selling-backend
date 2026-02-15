require('dotenv').config();
console.log(process.env.MONGO_URL);

const { sign } = require("jsonwebtoken");
const { userRouter } = require("./routes/user");
const { courseRouter } = require("./routes/course");
const { adminRouter } =  require("./routes/admin");
require("./db");
const express = require("express");
const mongoose = require("mongoose");
const app = express();
app.use(express.json());


app.use("/api/v1/user", userRouter)
app.use("/api/v1/course", courseRouter)
app.use("/api/v1/admin", adminRouter)


async function main() {
    await mongoose.connect(process.env.MONGO_URL);
    app.listen(3000);
    console.log("lisinting")

    
}
main()


